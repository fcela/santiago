// Two houses where Rúa de Fonseca meets Rúa do Franco, from panoramas of 15 October 2026 on Mapillary: the granite corner house with yellow shop signs, tall green windows and white panels between stone
// strips, and the white house of a silversmith beside it, with an arched door, white shutters folded out and ornate white guards. Positions along the fronts were measured in the pictures.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { front, planFronts, row } from './alleruulloa.js';
import { balcony, railing } from './houses.js';
import { iron } from './casinovilar.js';
import { text } from './lettering.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, STONE = lin('#bd9858', .2), LIME = lin('#e3dccd', .15), DARK = '#1d2321', GREEN = '#1f4a35', WHITE = '#efeee9', YELLOW = lin('#e3bd50'), MAROON = lin('#5a1f22'), IRON = lin('#1d1f20'), PALE = lin('#e9e8e2'), GOLD = lin('#c9a544');
const CORNER = 193117469, SMITH = 1234133321, TOP = 8.5, FOOT = 4.15, Y = 251.25;
const GOODS = [.1784, .2412, .2529, .3196, .3627]; // shop windows with shelves of goods
const WALLS = [[-2, 4.15, 'ashlar', STONE], [4.15, TOP, 'plaster', LIME]], tall = us => row(us, FOOT + .05, 1.2, 2.95, 'f', GREEN);
const F = {
  north: { id: CORNER, y: Y, top: TOP, plain: 1, ds: GOODS, e: [[55, 86.4], [44, 88]], v: WALLS, h: [[.115, 0, .95, 3, 'S', DARK], [.41, .05, 2.6, 2.55, 'S', DARK], [.72, .05, 1.45, 2.55, 'S', DARK], ...tall([.14, .44, .73])], b: [] },
  cut: { id: CORNER, y: Y, top: TOP, plain: 1, ds: GOODS, e: [[44, 88], [42.1, 89.9]], v: [[-2, TOP, 'ashlar', STONE]], h: [[.5, 0, 1.25, 2.5, 'S', DARK], ...tall([.5])], b: [] },
  west: { id: CORNER, y: Y, top: TOP, plain: 1, ds: GOODS, e: [[42.1, 89.9], [42.6, 95.4]], v: WALLS, h: [[.25, .05, 1.65, 2.5, 'S', DARK], [.68, 0, .95, 3.1, 'D', '#20332a'], ...tall([.22, .7])], b: [] },
  smith: { id: SMITH, y: 250.75, top: 10.2, plain: 1, ds: GOODS, e: [[42.6, 95.4], [44.1, 111]], v: [[-2, .3, 'ashlar', STONE], [.3, 10.2, 'plaster', LIME]], h: [[.09, .3, .95, 2.75, 'S', DARK], [.26, .3, 1, 2.75, 'S', DARK], [.46, 0, 1.15, 2.5, 'S', DARK], [.68, .3, 1.15, 2.8, 'S', DARK], [.88, .25, 1.3, 2.95, 'S', DARK], ...row([.09, .26, .46, .68, .88], 3.95, 1, 2.2, 'f', WHITE), ...row([.09, .26, .46, .68, .88], 7, 1, 2, 'f', WHITE)], b: [] },
};
export function planCorticela(W) { planFronts(W, F); }
export function corticela(B, K, W, c) {
  K.c = c; const f = {}; Object.entries(F).forEach(([n, k], i) => { f[n] = front(B, K, W, c, k, 840 + i); });
  const at = (n, t) => F[n].h.filter(h => !t || t.includes(h[4])).map(([u, v, w, h]) => ({ m: u * f[n].length, v, w, h }));
  // Stone strips beside an opening, from one level to another, leaving the opening free
  const sides = (g, h, v0, v1, k) => { for (const s of [-1, 1]) { const a = h.m + s * h.w / 2, b = a + s * k; g.box('ashlar', Math.min(a, b), v0, -.02, Math.max(a, b), v1, .06, STONE); } };
  for (const n of ['north', 'cut', 'west']) { const g = f[n], L = g.length; g.box('trim', 0, 3.8, 0, L, 4.15, .07, c, ''); g.box('ashlar', 0, 7.35, 0, L, TOP - .2, .06, STONE, ''); g.mould('trim', [[.05, -.3], [.14, -.2], [.34, -.08], [.4, 0], [0, .02]], 0, L, TOP, c, true);
    for (const h of at(n, 'f')) { if (n !== 'cut') { sides(g, h, 4.15, 7.35, .3); sides(g, h, 4.15, 4.9, .45); } if (n === 'cut') { balcony(g, h.m - .95, h.m + .95, FOOT, c, .5); } else iron(K, g, h.m - h.w / 2 + .02, h.m + h.w / 2 - .02, FOOT + .05, .06, 1); }
    // Grooves between the blocks of the ground floor
    for (let v = .55; v < 3.5; v += .5) for (let u = .15; u < L - .5; u += .1) { const e = u + .1; if (!at(n, 'SD').some(h => u < h.m + h.w / 2 + .28 && e > h.m - h.w / 2 - .28)) g.box('paint', u, v, -.01, e, v + .025, .004, lin('#5d4f38')); }
    for (const u of n === 'cut' ? [] : n === 'north' ? [L - .28] : [0]) g.box('ashlar', u, 4.15, 0, u + .28, TOP - .2, .06, STONE, '');
    let a = [0, 3.72, .1]; for (let i = 1; i <= 8; i++) { const b = [L * i / 8, 3.7 + (i % 2) * .03, .1]; K.rod(g, a, b, .03, 'iron', 4, IRON); a = b; } }
  const board = (g, h, top, size) => { g.box('paint', h.m - h.w / 2, h.v + h.h, -.12, h.m + h.w / 2, top, .05, YELLOW, ''); text(K, g, 'CORTICELA', h.m - size * 3.25, (h.v + h.h + top) / 2 - size / 2 + .05, size, { w: .06, r: size * .09, c: MAROON }); g.box('paint', h.m - size * 1.2, h.v + h.h + .1, .05, h.m + size * 2.2, h.v + h.h + .17, .06, MAROON, ''); };
  { const [, a, b] = at('north', 'S'), [d] = at('west', 'S'), [e] = at('cut', 'S'); board(f.north, a, 3.25, .24); board(f.north, b, 3.25, .2); board(f.west, d, 3.2, .2);
    // Blue picture sign over the corner door, rolled pale awnings, red and yellow notices, shirts hung at the doors
    f.cut.box('paint', e.m - .62, 2.5, -.12, e.m + .62, 3.2, .05, lin('#4b8fc0'), ''); f.cut.box('paint', e.m - .45, 2.62, .05, e.m - .12, 3.05, .07, lin('#7a3a2c'), ''); f.cut.box('paint', e.m + .12, 2.75, .05, e.m + .45, 2.95, .07, YELLOW, '');
    for (const [g, h] of [[f.cut, e], [f.west, d]]) { const r = h.w / 2 + .2; K.rod(g, [h.m - r, 3.42, .14], [h.m + r, 3.42, .14], .075, 'paint', 8, lin('#bfa68f')); }
    f.west.box('paint', .06, 3, 0, .36, 3.22, .06, lin('#e0a13a'), ''); for (const [v, q] of [[2, '#a8322a'], [1.55, '#8c2f26'], [1.15, '#d8a33a'], [.75, '#b0392c']]) f.cut.box('paint', f.cut.length - .5, v, 0, f.cut.length - .22, v + .33, .03, lin(q), '');
    const shirt = (g, u, v, q) => { const k = lin(q); g.box('paint', u - .19, v, .1, u + .19, v + .55, .14, k, ''); g.box('paint', u - .33, v + .32, .1, u + .33, v + .55, .135, k, ''); }; shirt(f.cut, .42, 1.9, '#1c1d20'); shirt(f.cut, .42, 1.15, '#2f9bb0'); const [t] = at('north', 'S'); shirt(f.north, t.m - .5, 2, '#3aa79b'); shirt(f.north, t.m + .22, 2, '#1c1d20'); shirt(f.north, t.m - .1, 1.15, '#8a8c8e'); }
  K.rod(f.west, [.05, -.3, .09], [.05, TOP - .3, .09], .05, 'paint', 7, lin('#3a2f2d')); K.rod(f.west, [f.west.length - .06, -.3, .09], [f.west.length - .06, TOP - .3, .09], .05, 'paint', 7, lin('#4a2c2a'));
  // House of the silversmith: stone frames under flat arches, bands at each floor, strips beside the windows, shutters folded out
  const g = f.smith, L = g.length, S = at('smith', 'S'); g.box('ashlar', L - .6, -1, 0, L, 10, .06, STONE, ''); for (const v of [3.55, 6.65]) g.box('ashlar', 0, v, 0, L, v + .32, .07, STONE, ''); g.box('ashlar', 0, 9.6, 0, L, 10, .07, STONE, '');
  S.forEach((h, i) => { if (i === 2) { const P = k => [h.m - Math.cos(Math.PI * k / 12) * (h.w / 2 + .12), 2.35 + Math.sin(Math.PI * k / 12) * (h.w / 2 + .12), .03]; sides(g, h, 0, 2.4, .24); for (let k = 0; k < 12; k++) K.rod(g, P(k), P(k + 1), .13, 'trim', 6); const arc = Array.from({ length: 13 }, (_, k) => [h.m + Math.cos(Math.PI * k / 12) * h.w / 2, 2.35 + Math.sin(Math.PI * k / 12) * h.w / 2]); B.poly('paint', arc.map(p => g.p(...p, .025)), arc, lin('#b5652f'), g.n); g.box('paint', h.m - h.w / 2, 2.33, 0, h.m + h.w / 2, 2.41, .05, lin('#3b2c22'), ''); return; }
    sides(g, h, 0, h.v + h.h, .24); for (let k = 0; k < 6; k++) { const a = h.m - h.w / 2 - .26 + (h.w + .52) * k / 6, b = a + (h.w + .52) / 6, r = Math.sin(Math.PI * (k + .5) / 6) * .1; g.box('ashlar', a, h.v + h.h, -.02, b, h.v + h.h + .26 + r, .065, STONE); } });
  let open = 0; for (const h of at('smith', 'f')) { sides(g, h, h.v - .1, h.v + h.h + .35, .17); iron(K, g, h.m - h.w / 2 + .03, h.m + h.w / 2 - .03, h.v + .02, .05, .85); railing(g, h.m - h.w / 2, h.m + h.w / 2, h.v, .05, .07, .88, PALE, .5);
    if (++open % 5 > 1) for (const s of [-1, 1]) { const u = h.m + s * (h.w / 2 + .02), q = new Frame(B, g.p(u, h.v, .03), g.t.map((x, k) => s * x * .17 + g.n[k] * .985), g.n.map((x, k) => s * x * .17 - g.t[k] * .985)); for (const k of [0, 1]) { q.box('paint', .01, .02 + k * h.h / 2, -.02, .48, h.h * (k + 1) / 2 - .02, .02, PALE, ''); for (const w of [-.032, .02]) q.box('paint', .08, .12 + k * h.h / 2, w, .41, h.h * (k + 1) / 2 - .12, w + .012, lin('#d9d8d1'), ''); } } }
  for (const i of [3, 4]) { const h = S[i]; text(K, g, 'MAELOC', h.m - .29, 2.6, .12, { w: -.12, r: .014, c: GOLD }); } for (const u of [.57, .79]) K.rod(g, [u * L - .3, 3.5, .08], [u * L + .3, 3.56, .3], .03, 'iron', 5, IRON);
  { const u = .57 * L, q = new Frame(B, g.p(u, 3.15, .25), g.n, g.t.map(x => -x)), r = new Frame(B, g.p(u, 3.15, 1.15), g.n.map(x => -x), g.t); for (const k of [q, r]) { k.box('paint', 0, 0, -.02, .9, .5, .02, lin('#15181a'), ''); text(K, k, 'MAELOC', .1, .18, .145, { w: .025, r: .015, c: PALE }); } K.rod(g, [u, 3.75, 0], [u, 3.75, 1.2], .018, 'iron', 5, IRON); for (const w of [.35, 1.05]) K.rod(g, [u, 3.6, w], [u, 3.76, w], .012, 'iron', 4, IRON); }
  let a = [0, 3.5, .08]; for (let i = 1; i <= 16; i++) { const b = [L * i / 16, 3.48 + (i % 2) * .04, .08]; K.rod(g, a, b, .02, 'iron', 4, IRON); a = b; } g.mould('trim', [[.05, -.25], [.14, -.16], [.3, -.06], [.36, 0], [0, .02]], 0, L, 10.2, c, true);
}
