// The square before Santo Agostiño, from photographs of its church front on Wikimedia Commons (2026 and earlier): on the south side a white house with arched openings on three
// floors and the granite Pazo de Altamira with a glazed gallery at its corner; on the north side the heights of five houses, read against the measured church front.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { H, on } from './chapels.js';
import { door, gallery, railing, random, sash, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = lin('#e9e8e3'), FRAME = lin('#e8e6df'), BLACK = lin('#1c1d1e'), PALE = lin('#dfe1df'), ARCHED = 193150700, PAZO = 1189322018;
const E = { arched: [[325.4, -4.8], [311.8, -11.5]], pazo: [[340.8, 2.7], [330.4, -2]] }, EAVES = { 193312065: [7.2, 347, -11.6], 193312048: [10, 340.5, -13.4], 193312044: [10.9, 334.5, -14.8], 193312057: [12, 329.6, -16.4], 193312059: [13.6, 324.6, -18] };
const mid = ([a, b]) => [(a[0] + b[0]) / 2 + 1, (a[1] + b[1]) / 2 - 1.4], ends = ([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1]);
export function planPescaderia(W) {
  W.trees = W.trees.filter(t => !(t[0] > 306 && t[0] < 346 && t[1] > -24 && t[1] < 0));
  for (const b of W.buildings) { const e = EAVES[b.id]; if (e) { b.h = W.ground(e[1], e[2]) + e[0] - b.y; b.fit = 1; } else if (b.id === ARCHED || b.id === PAZO) { const s = b.id === PAZO ? E.pazo : E.arched; b.h = W.ground(...mid(s)) + (b.id === PAZO ? 12.2 : 12.8) - b.y; b.fit = b.done = 1; b.skip = on(s); } }
}
export function pescaderia(B, K, W, c) {
  K.c = c; const R = random(700);
  { const e = E.arched, L = ends(e), top = 12.8, f = Frame.wall(B, ...e[0], ...e[1], W.ground(...mid(e))), n = 6, us = [...Array(n)].map((_, i) => 1.35 + i * (L - 2.7) / (n - 1)), low = us.map(u => H(u, .02, 1.3, 3.45, .3)), one = us.map(u => H(u, 5.05, 1.15, 2.7, .28)), two = us.map(u => H(u, 9.15, 1.05, 2.5, .25));
    wall(f, 'plaster', 0, L, -1.4, 4.4, low, WHITE, { depth: .35 }); wall(f, 'plaster', 0, L, 4.4, 8.5, one, WHITE, { depth: .3 }); wall(f, 'plaster', 0, L, 8.5, top, two, WHITE, { depth: .22 });
    low.forEach((h, i) => { surround(f, h, c, .3, .06); if (i % 2) door(f, h, BLACK, R); else sash(f, h, BLACK, R, { rows: 5 }); if (K.fine) for (let u = h.u + .12; u < h.u + h.w; u += .13) f.box('iron', u - .01, 2.55, -.12, u + .01, h.v + h.h - .1, -.09, BLACK, ''); }); for (const h of one) { surround(f, h, c, .28, .06); sash(f, h, PALE, R, { rows: 4 }); railing(f, h.u - .03, h.u + h.w + .03, h.v, .01, .09, .95, BLACK); } for (const h of two) sash(f, h, PALE, R, { rows: 4 });
    f.box('trim', 0, 4.75, 0, L, 4.98, .1, c, ''); let at = 0; for (const h of [...low, { u: L + .3, w: 0 }]) { f.box('ashlar', at, -1.4, 0, h.u - .3, .75, .05, c, ''); at = h.u + h.w + .3; } for (const u of [0, L - .45]) f.box('ashlar', u, -1.4, 0, u + .45, 4.75, .06, c, ''); }
  { const e = E.pazo, L = ends(e), top = 12.2, f = Frame.wall(B, ...e[0], ...e[1], W.ground(...mid(e))), all = [1.55, 4.5, 7.1, 9.7], us = all.slice(1), low = all.map(u => H(u, .02, 1.25, 3.05, .3)), one = us.map(u => H(u, 4.75, 1, 2.35)), two = us.map(u => H(u, 8.7, 1, 2.1));
    wall(f, 'ashlar', 0, L, -1.4, 4.05, low, c, { depth: .32 }); wall(f, 'ashlar', 0, L, 4.05, 8, one, c, { depth: .28 }); wall(f, 'ashlar', 0, L, 8, top, two, c, { depth: .28 }); low.forEach((h, i) => { surround(f, h, c, .2, .05, false); if (i % 2) sash(f, h, FRAME, R, { rows: 4, solid: .6 }); else door(f, h, FRAME, R); });
    for (const h of [...one, ...two]) { surround(f, h, c, .18, .05); sash(f, h, FRAME, R, { rows: 3, solid: .5 }); if (h.v < 5) railing(f, h.u - .03, h.u + h.w + .03, h.v, .01, .08, .9, BLACK); } for (const v of [4, 8]) f.box('trim', 0, v, 0, L, v + .24, .12, c, ''); f.box('trim', 0, top - .45, 0, L, top - .2, .14, c, ''); f.box('trim', 0, top - .2, 0, L, top, .3, c, ''); for (const u of [3.05, L - .5]) f.box('ashlar', u, -1.4, 0, u + .5, top - .4, .1, c, '');
    for (const [v, h] of [[4.4, 3.2], [7.6, 3.1]]) gallery(f, .12, 2.95, v, v + h, FRAME, R, .75); f.box('trim', .02, 4.2, 0, 3.05, 4.42, .85, c, ''); }
}
