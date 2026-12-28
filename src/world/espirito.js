// No. 19 of Rúa do Espírito Santo, the tall granite house opposite the convent of Santa Clara, measured on a frontal photograph of 2026 on Wikimedia Commons,
// and the heights of its neighbours and of the low houses, the tall one and the open one of Rúa dos Basquiños that photographs of the same year show.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { H, on } from './chapels.js';
import { door, random, railing, sash, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, GREEN = lin('#25423d'), IRON = lin('#1c1d1f'), PLASTER = lin('#dcd6c8'), ID = 1189004601, FRONT = [[395.5, -617.9], [398.7, -625.7]], MID = [397.6, -621.8];
// Eaves above the pavement in metres, with a point of the pavement before each house
const EAVES = { 1189004600: [10.2, 394.6, -614.5], 1189004602: [8.7, 399.9, -627.5], 1189004604: [8.6, 401.8, -633], 1175376551: [4.8, 574, -778], 1175376552: [4.9, 577.2, -780.8], 1175376553: [5, 581, -783.8], 1175376554: [10.4, 588, -784.8] };
export function planEspirito(W) { for (const b of W.buildings) { const e = EAVES[b.id]; if (e) { b.h = W.ground(e[1], e[2]) + e[0] - b.y; b.fit = 1; } else if (b.id === ID) { b.h = W.ground(...MID) + 11.95 - b.y; b.fit = b.done = 1; b.skip = on(FRONT); } } }
export function espirito(B, K, W, c) {
  K.c = c; const R = random(19), f = Frame.wall(B, ...FRONT[0], ...FRONT[1], W.ground(...MID)), L = Math.hypot(FRONT[1][0] - FRONT[0][0], FRONT[1][1] - FRONT[0][1]), us = [1.85, 4.25, 6.65], w = (u, v, h, k = 1.1) => H(u - k / 2, v, k, h);
  const rows = [[-1.2, 2.8, [w(us[0], .95, 1.5, 1.3), w(us[1], .05, 2.45, 1.3), w(us[2], .95, 1.5, 1.3)]], [2.8, 5.75, [w(us[0], 3.9, 1.4), w(us[1], 2.92, 2.38), w(us[2], 3.9, 1.4)]], [5.75, 8.6, us.map(u => w(u, 5.86, 2.35))], [8.6, 11.95, [w(us[0], 9.65, 1.4), w(us[1], 8.75, 2.3), w(us[2], 9.65, 1.4)]]];
  for (const [v0, v1, holes] of rows) { wall(f, 'ashlar', 0, L, v0, v1, holes, c, { depth: .3 }); for (const h of holes) h.v < .5 ? door(f, h, GREEN, R) : sash(f, h, GREEN, R, { rows: 3, solid: h.h > 2 ? .75 : 0 }); }
  f.box('trim', 0, 2.68, 0, L, 2.84, .06, c, ''); f.box('trim', .12, 5.6, 0, L - .12, 5.82, .72, c, ''); f.box('trim', .2, 5.45, 0, L - .2, 5.6, .5, c, ''); railing(f, .16, L - .16, 5.82, .04, .68, 1.02, IRON); for (const u of [0, L - .5]) f.box('ashlar', u, -1.2, 0, u + .5, 11.95, .07, c, '');
  // The low attic with three windows behind the edge of the roof
  const a = f.shift(0, 11.95, -.55), top = us.map(u => H(u - .5, .5, 1, .4)); wall(a, 'plaster', .15, L - .15, -.2, 1.05, top, PLASTER, { depth: .2 }); for (const h of top) sash(a, h, GREEN, R, { rows: 1 }); for (const u of [.15, L - .4]) a.box('plaster', u, -.2, -3.4, u + .25, 1.05, -.01, PLASTER, ''); a.box('roof', -.05, 1.05, -3.6, L + .05, 1.17, .35, lin('#9a6248'), '');
}
