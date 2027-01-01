// Pazo de Fondevila, at the corner of Casas Reais and Praza de Salvador Parga, from a walk of February 2019 on Mapillary: shop openings in moulded stone frames with cellar gratings below,
// a balcony along the whole first floor that bows out in the middle and goes round the corner, blue-green joinery, and the round corner with its coat of arms. The side on Praza de Salvador Parga is assumed.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { CORNICE, scale } from './baroque.js';
import { on } from './chapels.js';
import { railing, random, sash, surround, wall } from './houses.js';
const lin = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b, 0]; }, IRON = lin('#25302b'), WOOD = lin('#3c5a63');
const ID = 541432340, FRONT = [[333.19, -115.14], [326.46, -112.41]];
// Panels of small irregular stones in the square, left and right of a strip of slabs
export function pargaSurface(fill) { fill([[329.5, -123, 335.4, -127.6, 335, -137.5, 330.8, -138.6]], 'flag'); fill([[328.3, -122.4, 321.4, -121, 325.4, -136.6, 329.6, -138.3]], 'flag'); fill([[330.9, -139.8, 335.3, -138.7, 336.6, -143.6, 332.4, -145.6]], 'flag'); fill([[325.6, -138.2, 329.8, -139.9, 331.2, -145.8, 326.6, -147.4, 323.2, -145.6]], 'flag'); }
export function planFondevila(W) { const b = W.buildings.find(b => b.id === ID), s = b.skip, q = on(FRONT); b.skip = (...a) => q(...a) || !!s?.(...a); b.fit = b.done = 1; }
export function fondevila(B, K, W, c) {
  const b = W.buildings.find(b => b.id === ID), y = Math.min(...FRONT.map(p => W.ground(...p))), f = Frame.wall(B, ...FRONT[0], ...FRONT[1], y), L = f.length, T = b.y + b.h - y, R = random(ID), F = 3.9;
  const box = (u0, u1, v0, v1) => ({ u: u0, v: v0, w: u1 - u0, h: v1 - v0 }), shops = [box(1.75, 3.1, 1.5, 2.85), box(3.95, 4.9, .95, 2.9), box(5.5, 6.5, 1.75, 2.9)], vents = [box(2.15, 2.8, .7, 1.02), box(5.75, 6.25, 1, 1.27)], first = [box(2, 2.95, F + .12, 6.15), box(4, 4.9, F + .12, 6.15), box(5.65, 6.45, F + .12, 6.1)], second = [box(2, 2.95, 7.05, 8.75), box(4, 4.9, 6.95, 8.95), box(5.65, 6.45, 7.05, 8.7)];
  wall(f, 'ashlar', 0, L, -1, F, shops, c, { depth: .3 }); wall(f, 'ashlar', 0, L, F, T, [...first, ...second], c, { depth: .3 });
  shops.forEach((h, i) => { surround(f, h, c, .2, .05, i !== 1); f.box('trim', h.u - .3, h.v + h.h + .16, 0, h.u + h.w + .3, h.v + h.h + .24, .09, c, ''); if (i !== 1) for (const u of [h.u - .3, h.u + h.w + .16]) f.box('trim', u, h.v - .05, 0, u + .14, h.v + .35, .06, c, ''); f.rect('pane', h.u, h.v, h.u + h.w, h.v + h.h, -.2, lin(i === 1 ? '#5d6a63' : '#2b2f2d')); for (const u of [h.u, h.u + h.w - .05]) f.box('paint', u, h.v, -.2, u + .05, h.v + h.h, -.14, lin('#33372f'), ''); });
  f.box('trim', 3.7, .75, 0, 5.15, .95, .3, c, '');
  for (const h of vents) { f.rect('pane', h.u, h.v, h.u + h.w, h.v + h.h, .006, [.012, .013, .012, 0]); for (let u = h.u + .05; u < h.u + h.w; u += .07) f.box('iron', u - .007, h.v, .008, u + .007, h.v + h.h, .022, IRON, ''); f.box('iron', h.u, h.v + .14, .01, h.u + h.w, h.v + .165, .028, IRON, ''); }
  // Windows with a stone transom under a small upper light
  for (const h of [...first, ...second]) { const t = h.v + h.h - .5; surround(f, h, c, .17, .045, h.h < 1.9); f.box('trim', h.u - .1, t - .07, -.2, h.u + h.w + .1, t + .03, .08, c, ''); sash(f, { ...h, h: t - .07 - h.v }, WOOD, R, { rows: 3, solid: h.h > 1.9 ? .3 : 0 }); sash(f, { ...h, v: t + .03, h: .47 }, WOOD, R, { rows: 1, solid: 0 }); }
  // Long balcony: the middle stands out further; courses of mouldings carry it. Single balcony above the middle window
  for (const [a, z, d] of [[.3, 1.8, .6], [1.8, 6.2, .95], [6.2, L, .6]]) { for (const [v0, v1, k] of [[3.74, F + .06, 1], [3.6, 3.74, .82], [3.44, 3.6, .6], [3.26, 3.44, .36], [3.1, 3.26, .18]]) f.box('trim', a, v0, 0, z, v1, d * k, c, ''); railing(f, a + .03, z - .03, F + .06, d > .9 ? .6 : .55, d - .06, .98, IRON, .15); }
  for (const [a, z, v0, v1, d] of [[3.55, 5.35, 6.72, 6.88, .7], [3.7, 5.2, 6.56, 6.72, .5], [3.9, 5, 6.38, 6.56, .28]]) f.box('trim', a, v0, 0, z, v1, d, c, ''); railing(f, 3.59, 5.31, 6.88, .02, .64, .95, IRON, .13);
  // Pier of long and short stones at the party wall
  for (let v = -.6, i = 0; v < T - .5; v += .42, i++) f.box('ashlar', 0, v, 0, i % 2 ? .75 : .5, v + .41, .09, c, ''); for (let i = 0; i < 4; i++) f.box('trim', 0, 2.7 + i * .26, 0, .3 + i * .1, 2.96 + i * .26, .15 + i * .14, c, '');
  f.mould('trim', scale(CORNICE, .7), 0, L, T - .5, c, true);
  // Gable over the front, with a window and a small balcony in the attic and a tiled coping
  { const G = T - .02, P = 2.5, a = .35, z = L - .1, m = (a + z) / 2, slope = u => P * (1 - Math.abs(u - m) / (m - a)), h = box(m - .48, m + .48, G + .28, G + 1.72), q = [[a, G], [h.u, G], [h.u, h.v], [h.u, G + slope(h.u)], [m, G + P], [h.u + h.w, G + slope(h.u + h.w)], [h.u + h.w, h.v], [h.u + h.w, G], [z, G]];
    const face = (...k) => { const pts = k.map(([u, v]) => f.p(u, v, 0)); B.poly('ashlar', pts, k, c, f.n); }; face(q[0], q[1], q[3]); face(q[7], q[8], q[5]); face(q[1], q[7], q[6], q[2]); face([h.u, h.v + h.h], [h.u + h.w, h.v + h.h], q[5], q[4], q[3]); face([h.u, h.v + h.h], q[3], [h.u, h.v + h.h]);
    surround(f, h, c, .15, .05, false); sash(f, h, WOOD, R, { rows: 3, solid: .25 }); f.box('trim', m - .95, G + .1, 0, m + .95, G + .26, .55, c, ''); railing(f, m - .92, m + .92, G + .26, .02, .5, .9, IRON, .13);
    for (const [u0, u1] of [[a - .15, m], [m, z + .15]]) { const v = u => G + slope(Math.max(a, Math.min(z, u))) + .02, A = (u, d, w) => f.p(u, v(u) + d, w); B.quad('trim', A(u0, 0, .18), A(u1, 0, .18), A(u1, .16, .18), A(u0, .16, .18), 0, 0, 3, .16, c, f.n); B.quad('roof', A(u0, .16, .24), A(u1, .16, .24), A(u1, .2, -3.2), A(u0, .2, -3.2), 0, 0, 3.4, 3.4, lin('#ffffff')); B.quad('trim', A(u0, 0, 0), A(u1, 0, 0), A(u1, 0, .18), A(u0, 0, .18), 0, 0, 3, .2, c, [0, -1, 0]); } }
  // Round corner: moulded foot, the balcony going round it, the arms below the cornice
  const g0 = W.ground(324.5, -112.5), top = b.y + b.h - g0, lift = y - g0, x = 326.42, z = -111.46, r = .98, q = new Frame(B, [x, g0, z], [1, 0, 0], [0, 0, 1]), D = F + .06 + lift;
  q.lathe('ashlar', [[r + .16, -1], [r + .16, .35], [r + .08, .45], [r + .1, .6], [r, .7], [r, D - .85], [r + .12, D - .8], [r + .25, D - .6], [r + .45, D - .35], [r + .6, D - .15], [r + .6, D], [r, D + .01], [r, top - .6], [r + .1, top - .55], [r + .18, top - .35], [r + .42, top - .15], [r + .42, top + .04], [0, top + .1]], 0, 0, 0, 28, c);
  const o = r + .53, p = (a, v) => [Math.cos(a) * o, v, Math.sin(a) * o]; for (let i = 0; i < 22; i++) { const a = Math.PI * (.62 + i / 22 * .98), e = Math.PI * (.62 + (i + 1) / 22 * .98); K.rod(q, p(a, D), p(a, D + .96), .011, 'iron', 4, IRON); K.rod(q, p(a, D + .98), p(e, D + .98), .025, 'iron', 5, IRON); K.rod(q, p(a, D + .1), p(e, D + .1), .014, 'iron', 4, IRON); }
  const s = q.shift(-.72 * r, 0, -.7 * r).turn(-2.36); K.relief(s, -.62, top - 3.1, .62, top - .9, .05, 71); s.box('carved', -.34, top - .9, 0, .34, top - .62, .2, c, '');
}
