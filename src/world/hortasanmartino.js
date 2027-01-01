// The ground behind San Martiño Pinario, between its north wing and Costa Vella, from the aerial picture of the national mapping agency (PNOA): a lawn, a concrete car park, belts of trees, a sand path and a long shed with a sheet-metal roof.
// The aerial picture gives the plan. The height and the walls of the shed are estimates.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { random } from './houses.js';
import { car } from './cars.js';
const lin = (h, a = .2) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const GRASS = [[58.5, -209, 62.5, -262, 66, -274.5, 97, -280, 98, -273, 94, -270.5, 81, -271.5, 77.5, -247, 75, -230, 69.5, -227.5, 68.6, -213, 67, -210], [95, -268, 99.5, -273, 93.5, -228, 88, -228, 91.5, -245], [100.5, -279, 126, -282.5, 122, -262, 121, -240, 119, -221.5, 106, -218.5, 95, -214.5, 93.2, -222], [126, -283, 133, -285, 128.5, -246, 127, -233, 119.5, -236, 121.5, -262], [76, -210.5, 97, -213.5, 95, -221, 86, -221], [148.5, -289.5, 164, -292.5, 160, -255, 150, -235, 148.5, -221, 139.5, -219.5]], SAND = [133, -285.5, 139.5, -287, 132.5, -232, 129, -214, 121, -216, 119.5, -224, 127, -233, 128.5, -246];
export function hortaSurface(fill) { fill([[57, -198, 62, -262, 66, -274.5, 128, -286, 148, -289.5, 140, -214, 130, -213, 126, -207, 109, -207.5]], 'concrete'); for (const g of GRASS) fill([g], 'grass'); fill([SAND], 'gravel'); }
// Long shed: south end, north end, half width
const S0 = [133.8, -216], S1 = [143.5, -283.6], HALF = 4.5, TREES = [[69, -263, 13, 3.6], [72.5, -256, 11, 3.2], [66, -254, 14, 3.6], [71.5, -247, 12, 3.4], [66.5, -246, 15, 3.6], [72.5, -239, 11, 3.2], [71, -231, 10, 3], [72.5, -225, 9, 2.6], [65.5, -224, 13, 3.4], [69, -216, 10, 3], [126, -247.5, 8, 2.8], [125, -236, 8, 3], [127.5, -268, 8, 2.8], [130, -277, 8, 2.8], [124.5, -258, 7, 2.5], [101.5, -280, 7, 2.6], [110, -280.5, 7, 2.4], [90, -277.5, 9, 3.2], [95, -278, 8, 2.8], [92, -211.5, 11, 3.8], [88, -217, 10, 3.4], [103.5, -214, 9, 2.8]];
const CARS = [[94, -268, 1.5, 'white'], [89.5, -248.3, 1.5, 'white'], [89.6, -239.4, 1.5, 'white'], [89.3, -236.7, 1.5, 'white'], [87.2, -231.5, 1.45, 'white'], [84, -229.2, 1.5, 'white'], [83.8, -226.2, 1.5, 'white'], [83.5, -223.6, 1.5, 'grey'], [72, -226, 1.55, 'white'], [71.8, -223.6, 1.55, 'black'], [71.5, -220.9, 1.55, 'grey'], [71, -218.2, 1.55, 'red'], [71.2, -215.7, 1.55, 'red']], PAINT = { white: '#e4e5e3', grey: '#4a4f54', black: '#1d1f22', red: '#9a1f1c' };
export function planHorta(W) {
  const d = [S1[0] - S0[0], S1[1] - S0[1]], L = Math.hypot(...d), n = [d[1] / L, -d[0] / L]; for (let u = 1; u < L; u += 2) for (let w = -HALF + 1; w < HALF; w += 1.8) W.disc(S0[0] + d[0] * u / L + n[0] * w, S0[1] + d[1] * u / L + n[1] * w, 1.25);
  W.trees = W.trees.filter(([x, z]) => !(x > 76 && x < 95 && z > -271 && z < -221)); for (const [x, z, h, r] of TREES) W.trees.push([x, z, h, 0, r]); for (const [x, z] of CARS) W.disc(x, z, 1.1);
  W.barriers.push({ k: 'wall', h: .7, p: [99.9, -277, 97.5, -258, 94.8, -236, 92.8, -221.5], m: 'rubble' });
}
export function horta(B, K, W, c) {
  const d = [S1[0] - S0[0], S1[1] - S0[1]], L0 = Math.hypot(...d), y0 = W.ground(...S0), y1 = W.ground(...S1), N = 12, WALL = lin('#cfcfc8', .5), ROOF = lin('#7f8f98', .25), DARK = lin('#3d464b', .2), n = [d[1] / L0, -d[0] / L0], P = (t, w, h) => [S0[0] + d[0] * t + n[0] * w, y0 + (y1 - y0) * t + h, S0[1] + d[1] * t + n[1] * w];
  for (const s of [-1, 1]) for (let i = 0; i < N; i++) { // Each bay: wall, post and the roof slope above it
    const a = i / N, b = (i + 1) / N, q = [P(a, s * HALF, -2), P(b, s * HALF, -2), P(b, s * HALF, 3.5), P(a, s * HALF, 3.5)], l = L0 / N; B.quad('plaster', ...(s > 0 ? [q[1], q[0], q[3], q[2]] : q), 0, 0, l, 5.5, WALL, [n[0] * s, 0, n[1] * s]);
    for (let k = 0; k < 12; k++) { const e = a + (b - a) * k / 12, g = a + (b - a) * (k + .55) / 12, r = (h, o) => [P(e, s * (HALF + .5), 3.4 + o), P(g, s * (HALF + .5), 3.4 + o), P(g, 0, h + o), P(e, 0, h + o)]; const f = r(4.9, .05); B.quad('paint', ...(s > 0 ? [f[1], f[0], f[3], f[2]] : f), 0, 0, .3, 5, ROOF, [n[0] * s * .28, .96, n[1] * s * .28]); } // ribs
    const f = [P(a, s * (HALF + .5), 3.4), P(b, s * (HALF + .5), 3.4), P(b, 0, 4.9), P(a, 0, 4.9)]; B.quad('paint', ...(s > 0 ? [f[1], f[0], f[3], f[2]] : f), 0, 0, l, 5, lin('#6f7f88', .25), [n[0] * s * .28, .96, n[1] * s * .28]); const e = [P(a, s * (HALF + .5), 3.22), P(b, s * (HALF + .5), 3.22), P(b, s * (HALF + .5), 3.46), P(a, s * (HALF + .5), 3.46)]; B.quad('paint', ...(s > 0 ? [e[1], e[0], e[3], e[2]] : e), 0, 0, l, .25, DARK, [n[0] * s, 0, n[1] * s]);
    const u = [P(a, s * HALF, 3.38), P(b, s * HALF, 3.38), P(b, s * (HALF + .5), 3.3), P(a, s * (HALF + .5), 3.3)]; B.quad('paint', ...(s > 0 ? u : [u[1], u[0], u[3], u[2]]), 0, 0, l, .5, DARK, [0, -1, 0]);
  }
  for (const t of [0, 1]) { const q = [P(t, -HALF, -2), P(t, HALF, -2), P(t, HALF, 3.5), P(t, 0, 4.85), P(t, -HALF, 3.5)], m = t ? 1 : -1; B.poly('plaster', t ? q.slice().reverse() : q, (t ? q.slice().reverse() : q).map((p, i) => [i, p[1]]), WALL, [d[0] / L0 * m, 0, d[1] / L0 * m]); }
  // West side: openings with sliding doors between posts
  const f = Frame.wall(B, S1[0] + n[0] * HALF, S1[1] + n[1] * HALF, S0[0] + n[0] * HALF, S0[1] + n[1] * HALF, 0), g = f.n[0] < 0 ? f : Frame.wall(B, S0[0] - n[0] * HALF, S0[1] - n[1] * HALF, S1[0] - n[0] * HALF, S1[1] - n[1] * HALF, 0);
  for (let i = 0; i < N; i++) { const a = L0 * i / N, p = g.p(a + L0 / N / 2, 0, .5), y = W.ground(p[0], p[2]); g.box('paint', a + .7, y - .3, 0, a + L0 / N - .7, y + 2.6, .05, lin('#8b959a', .3), ''); g.box('paint', a + L0 / N / 2 - .03, y, .05, a + L0 / N / 2 + .03, y + 2.6, .07, DARK, ''); g.box('ashlar', a - .15, y - 1, 0, a + .15, y + 3, .1, c, ''); }
  const R = random(64); for (const [x, z, a, col] of CARS) car(B, x, z, a + (R() - .5) * .08, R, W, undefined, PAINT[col]);
}
