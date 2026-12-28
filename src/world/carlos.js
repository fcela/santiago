// Two fronts on the south side of Avenida de Xoán Carlos I, from a photograph on Wikimedia Commons: a block of flats with bands of glazing on both sides
// of recessed balconies, and a granite house with arches below, a long balcony, a glazed bay and a gallery along its top floor.
// The ground floor of the block stands behind a hedge in the photograph and is assumed.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { H, on } from './chapels.js';
import { balcony, gallery, random, railing, sash, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, PAINT = lin('#eceae4'), METAL = lin('#ccd0d0'), GREY = lin('#b3b5b1'), BLOCK = 544336869, HOUSE = 544336871;
// Fronts from east to west, as seen from the avenue
const EDGE = { [BLOCK]: [[-41.32, 431.7], [-54.7, 434.8]], [HOUSE]: [[-33.5, 430.6], [-41.32, 431.7]] };
const ends = (W, id) => { const b = W.buildings.find(b => b.id === id), near = p => { let m = 1e9, q = p; const r = b.r[0]; for (let i = 0; i < r.length; i += 2) { const d = Math.hypot(r[i] - p[0], r[i + 1] - p[1]); if (d < m) { m = d; q = [r[i], r[i + 1]]; } } return q; }; return EDGE[id].map(near); };
export function planCarlos(W) { for (const id of [BLOCK, HOUSE]) { const b = W.buildings.find(b => b.id === id), e = ends(W, id), s = b.skip, t = on(e); b.skip = (...a) => t(...a) || !!s?.(...a); b.fit = 1; } }
export function carlos(B, K, W, c) {
  K.c = c; const place = id => { const b = W.buildings.find(b => b.id === id), e = ends(W, id), y = Math.min(...e.map(p => W.ground(...p))), f = Frame.wall(B, ...e[0], ...e[1], y); return [f, f.length, b.y + b.h - y, random(id)]; };
  { const [f, L, top, R] = place(BLOCK), low = 3.6, n = 5, s = (top - low) / n, a = L * .38, b = L * .7, deep = 1.3, shops = [[.5, a - .5], [a + .5, b - .5], [b + .5, L - .5]].map(([p, q]) => ({ u: p, v: .3, w: q - p, h: 2.6 }));
    wall(f, 'ashlar', 0, L, -1, low, shops, c, { depth: .2 }); for (const h of shops) f.rect('display', h.u, h.v, h.u + h.w, h.v + h.h, -.2, [1, 1, 1, R()]); f.rect('plaster', a, low, b, top, -deep, GREY); for (const u of [a - .12, b]) f.box('plaster', u, low, -deep, u + .12, top, .02, GREY, ''); f.box('plaster', a, top - .3, -deep, b, top, 0, GREY, ''); f.box('slabs', a, low - .2, -deep, b, low, 0, GREY, '');
    for (let i = 0; i < n; i++) { const v = low + i * s; for (const [p, q] of [[0, a], [b, L]]) { f.rect('plaster', p, v, q, v + s, -.02, GREY); gallery(f, p + .1, q - .06, v + .18, v + s - .1, METAL, R, .1); } f.box('slabs', a, v - .12, -deep, b, v + .06, .12, GREY, ''); railing(f, a + .02, b - .02, v + .06, -.05, .04, 1); const h = { u: a + .8, v: v + .12, w: b - a - 1.6, h: 2.1 }, g = f.shift(0, 0, -deep + .12); g.rect('paint', h.u, h.v, h.u + h.w, h.v + h.h, -.06, METAL); g.rect('glass', h.u + .08, h.v + .08, h.u + h.w - .08, h.v + h.h - .08, -.04, [.1, .13, .15, .9]); g.box('paint', h.u + h.w / 2 - .04, h.v, -.05, h.u + h.w / 2 + .04, h.v + h.h, .02, METAL, ''); }
    f.box('slabs', -.05, top - .1, -.1, L + .05, top + .08, .35, GREY, ''); }
  { const [f, L, top, R] = place(HOUSE), k = top / 14.6, at = [1.4, 4, 6.55].map(u => u / 7.9 * L), low = at.map(u => H(u, .1, 1.7, 3.5 * k, .85)), one = at.map(u => H(u, 4.7 * k, 1.1, 2.7 * k, .3)), two = at.slice(0, 2).map(u => H(u, 8.3 * k, 1.1, 2.2 * k, .25));
    wall(f, 'ashlar', 0, L, -1, top, [...low, ...one, ...two], c, { depth: .22 }); for (const h of low) { surround(f, h, c, .16, .04, false); f.rect('display', h.u, h.v, h.u + h.w, h.v + h.h, -.22, [1, 1, 1, R()]); } for (const h of [...one, ...two]) { surround(f, h, c, .16, .05, h.v > 6); sash(f, h, PAINT, R, { rows: 4 }); }
    f.box('trim', 0, 4.15 * k, 0, L, 4.35 * k, .1, c, ''); balcony(f, .2, L - .2, 4.6 * k, c, .75); gallery(f, L * .64, L - .15, 8 * k, 10.7 * k, PAINT, R, .6); f.box('trim', 0, 11 * k, 0, L, 11.2 * k, .12, c, ''); gallery(f, .08, L - .08, 11.4 * k, top - .08, PAINT, R, .45); }
}
