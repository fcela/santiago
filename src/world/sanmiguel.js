// Two houses of Rúa da Fonte de San Miguel from two frontal photographs on Wikimedia Commons: a granite house with a white gallery along its top floor,
// and its neighbour of plaster between granite window bays, with dark green joinery and one long balcony.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { on } from './chapels.js';
import { balcony, gallery, random, sash, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = lin('#dfdeda'), PAINT = lin('#efeeea'), GREEN = lin('#1f3a30'), GREY = lin('#6f7371'), IRON = lin('#1f2122');
// Edge on the street from north to south, and height of the eave above the street
const HOUSES = { 193327482: [[[175.78, -195.7], [175.09, -190.24]], 11.6], 193327487: [[[175.09, -190.24], [174.36, -184.48]], 11.5] };
export function planSanMiguel(W) { for (const b of W.buildings) { const q = HOUSES[b.id]; if (!q) continue; const [e, h] = q, s = b.skip, t = on(e); b.skip = (...a) => t(...a) || !!s?.(...a); b.h = Math.min(...e.map(p => W.ground(...p))) + h - b.y; b.fit = 1; } }
export function sanmiguel(B, K, W, c) {
  K.c = c; const place = id => { const [e, h] = HOUSES[id], f = Frame.wall(B, ...e[0], ...e[1], Math.min(...e.map(p => W.ground(...p)))); return [f, f.length, h, random(id)]; };
  const leaf = (f, h, col) => { f.rect('paint', h.u, h.v, h.u + h.w, h.v + h.h, -.18, col); for (const [a, b] of [[h.u, h.u + h.w / 2 - .015], [h.u + h.w / 2 + .015, h.u + h.w]]) for (const [v, t] of [[.12, .8], [.95, h.h - .15]]) f.box('paint', a + .1, h.v + v, -.18, b - .1, h.v + t, -.14, col, ''); };
  const bars = (f, h) => { for (let u = h.u + .06; u < h.u + h.w; u += .12) f.box('iron', u, h.v, -.05, u + .018, h.v + h.h, -.03, IRON, ''); for (const v of [.2, .5, .8]) f.box('iron', h.u, h.v + h.h * v, -.055, h.u + h.w, h.v + h.h * v + .025, -.025, IRON, ''); };
  { const [f, L, top, R] = place(193327482), s = L / 5.5, X = (a, b, v0, v1) => ({ u: a * s, v: v0, w: (b - a) * s, h: v1 - v0 }), low = X(1.2, 2.35, .95, 2.25), way = X(3.45, 4.6, .1, 2.3), one = [X(1.25, 2.2, 2.85, 4.9), X(3.35, 4.3, 2.85, 4.9)], two = [X(1.25, 2.2, 6.4, 7.6), X(3.35, 4.3, 6.4, 7.6)];
    wall(f, 'ashlar', 0, L, -1, top, [low, way, ...one, ...two], c, { depth: .16 }); for (const h of [low, ...two]) surround(f, h, c, .16, .03); for (const h of [way, ...one]) surround(f, h, c, .16, .03, false); sash(f, low, PAINT, R, { rows: 3 }); bars(f, low); leaf(f, way, GREY); for (const h of one) sash(f, h, PAINT, R, { rows: 3, solid: .55, back: .07 }); for (const h of two) sash(f, h, PAINT, R, { rows: 2, back: .07 });
    f.box('trim', 0, 2.62, 0, L, 2.76, .06, c, ''); f.box('trim', 0, 5.3, 0, L, 5.42, .05, c, ''); gallery(f, .1, L - .15, 8.1, top - .1, PAINT, R, .3); }
  { const [f, L, top, R] = place(193327487), s = L / 6, X = (a, b, v0, v1) => ({ u: a * s, v: v0, w: (b - a) * s, h: v1 - v0 }), bay = [[.55, 1.55], [2.55, 3.55], [4.5, 5.5]], g = [X(.45, 1.7, .1, 2.2), X(2.55, 3.55, .8, 2.2), X(4.4, 5.5, .1, 2.2)], rows = [[3.75, 5.05, 2.75], [6.45, 7.75, 5.45], [9.1, 10.3, 8.25]].map(([a, t, d]) => bay.map(([u, v], i) => X(u, v, i === 1 ? d : a, t))), tall = 8.05;
    wall(f, 'plaster', 0, L, -1, tall, [...g, ...rows[0], ...rows[1]], WHITE, { depth: .16 }); wall(f, 'ashlar', 0, L, tall, top, rows[2], c, { depth: .16 }); f.box('ashlar', L - .32, -1, 0, L, tall, .035, c, '');
    // Granite between the windows of one bay, from the ground to the balcony; at both ends the panel under the window, in the middle door above door
    bay.forEach(([a, b], i) => { const u0 = a * s - .2, u1 = b * s + .2, hs = [g[i], rows[0][i], rows[1][i]]; let v = -1; for (const h of hs) { for (const [p, q] of [[u0, h.u], [h.u + h.w, u1]]) if (q - p > .02) f.box('ashlar', p, h.v, 0, q, h.v + h.h, .03, c, ''); if (h.v > v) f.box('ashlar', u0, v, 0, u1, h.v, .03, c, ''); v = h.v + h.h; } f.box('ashlar', u0, v, 0, u1, tall, .03, c, ''); });
    f.rect('paint', g[0].u, g[0].v, g[0].u + g[0].w, g[0].v + g[0].h, -.15, lin('#181b1b')); bars(f, g[0]); sash(f, g[1], GREEN, R, { rows: 3 }); bars(f, g[1]); leaf(f, g[2], GREEN); rows.forEach(row => row.forEach((h, i) => { sash(f, h, GREEN, R, { rows: i === 1 ? 4 : 3, solid: i === 1 ? .7 : 0, back: .08 }); if (i !== 1) f.box('trim', h.u - .1, h.v - .1, 0, h.u + h.w + .1, h.v, .09, c, ''); }));
    f.box('trim', 0, 2.5, 0, L, 2.62, .07, c, ''); f.box('trim', 0, 5.28, 0, L, 5.4, .07, c, ''); balcony(f, .15, L - .15, 8.2, c, .62); f.mould('trim', [[.02, -.3], [.16, -.16], [.3, -.05], [.32, 0], [0, 0]], 0, L, top, c, true, 0); }
}
