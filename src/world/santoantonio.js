// The house with arched doors, four balconies and a gallery along the whole top floor on Rúa da Fonte de Santo Antonio, measured on a frontal photograph
// of 2026 on Wikimedia Commons whose scale comes from the width of the front on the map (14.1 m).
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { H, on } from './chapels.js';
import { balcony, door, gallery, random, sash, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = lin('#eceae5'), FRAME = lin('#e2dfd6'), BLACK = lin('#1d1e20'), ID = 193108497, FRONT = [[243.52, 329.98], [255.22, 322.07]], EAVE = 11.1;
export function planAntonio(W) { const g = W.ground(250, 327); for (const b of W.buildings) if (b.id === ID) { b.h = g + EAVE - b.y; b.fit = b.done = 1; b.skip = on(FRONT); } else if (b.id === 193108511) { b.h = g + 9.7 - b.y; b.fit = 1; } }
export function antonio(B, K, W, c) {
  K.c = c; const y = W.ground(250, 327), f = Frame.wall(B, ...FRONT[0], ...FRONT[1], y), L = Math.hypot(FRONT[1][0] - FRONT[0][0], FRONT[1][1] - FRONT[0][1]), R = random(ID), low = [[2.1, 1.87], [5.35, 1.2], [8.78, 1.2], [12, 1.87]].map(([u, w]) => H(u, .06, w, 2.74, .22)), up = [2.1, 5.33, 8.77, 11.98].map(u => H(u, 3.9, 1.05, 2.42, .16));
  wall(f, 'plaster', 0, L, -1.2, 3.6, low, WHITE, { depth: .3 }); wall(f, 'plaster', 0, L, 3.6, EAVE, up, WHITE, { depth: .28 });
  for (const h of low) { surround(f, h, c, .28, .05); door(f, h, BLACK, R); }
  let at = 0; for (const h of [...low, { u: L + .28, w: 0 }]) { f.box('ashlar', at, -1.2, 0, h.u - .28, .89, .04, c, ''); at = h.u + h.w + .28; }
  for (const h of up) { surround(f, h, c, .28, .05); sash(f, h, FRAME, R, { rows: 3, solid: .7 }); balcony(f, h.u - .62, h.u + h.w + .62, 3.88, c, .5); }
  f.box('trim', 0, 3.6, 0, L, 3.88, .07, c, ''); for (const u of [0, L - .42]) f.box('ashlar', u, -1.2, 0, u + .42, EAVE, .06, c, '');
  f.box('ashlar', .3, 7.2, 0, L - .3, 7.55, .5, c, ''); f.box('trim', .22, 7.45, 0, L - .22, 7.6, .62, c, ''); gallery(f, .26, L - .26, 7.6, EAVE - .15, FRAME, R, .55);
}
