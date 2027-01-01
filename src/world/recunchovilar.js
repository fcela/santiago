// Recess on the west side of Rúa do Vilar opposite the former Cine Yago, from panoramas of 15 October 2026 on Mapillary: a white house set back behind two parasols, between the ends of the arcades of its neighbours.
// Ends of each front are given from left to right for a viewer in the street.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { arc } from './chapels.js';
import { frame, hole, iron, slab, takeFronts } from './casinovilar.js';
import { random, sash, surround, wall } from './houses.js';
const lin = (h, a = .1) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = lin('#e4e4e0'), PALE = lin('#a3967c', .55), GREY = lin('#8f8573', .8), LIME = lin('#dedfdd', .4), OLD = lin('#cfcfca', .9), IRON = lin('#2a2927'), BLACK = lin('#1b1d1e'), CLOTH = lin('#eceae6');
const LEFT = 193321776, RIGHT = 1234133323;
const H = { back: { id: 1234133324, e: [[59.5, 253.9], [61.9, 248.8]], top: 10.3 }, left: { id: LEFT, e: [[62.7, 255.3], [59.5, 253.9]], low: 1 }, right: { id: RIGHT, e: [[61.9, 248.8], [65, 250.2]], low: 1 } };
const POLES = [[61.9, 252.1], [64.6, 252.6]];
export function planRecunchoVilar(W) {
  for (const b of W.buildings) { if (b.id === LEFT) { b.pass = 1; b.through = 1; } if (b.id === RIGHT) { b.pass = 0; b.through = 0; } }
  takeFronts(W, H); for (const [x, z] of POLES) W.disc(x, z, .3);
}
export function recunchoVilar(B, K, W, c) {
  const g = {}; for (const [n, k] of Object.entries(H)) if (k.y !== undefined) g[n] = Frame.wall(B, ...k.e[0], ...k.e[1], k.y).shift(0, 0, .02);
  const high = id => { const b = W.buildings.find(b => b.id === id); return b.y + b.h; };
  if (g.back) { const f = g.back, L = f.length, R = random(61), T = H.back.top, U = [.2, .52, .82].map(q => q * L), low = [hole(L * .3, 0, 1.9, 2.65), hole(L * .74, .35, 1.7, 2.2)], up = [[.85, 1, .85].map((w, i) => hole(U[i], 3.75, w, 2.15)), [.9, .95, .9].map((w, i) => hole(U[i], 6.75, w, 2.15))]; K.c = PALE;
    wall(f, 'plaster', 0, L, -2, T, [...low, ...up.flat()], LIME, { depth: .28 }); f.box('trim', .1, 2.72, 0, L - .1, 3.15, .06, lin('#c9c4b4', .2), ''); f.box('trim', 0, 3.15, 0, L, 3.3, .16, PALE, ''); for (const h of [...low, ...up.flat()]) surround(f, h, PALE, .17, .05, h.v > .1 && h.v < 1);
    { const h = low[0], a = h.u, e = a + h.w; f.rect('display', a, .02, e, 2.6, -.5, [.6, .5, .38, .33]); frame(f, a, 0, e, 2.65, -.12, BLACK, .07); f.box('wood', a + 1, 0, -.2, a + 1.06, 2.6, -.12, BLACK, ''); f.box('paint', a + .12, .9, -.1, a + .85, 2.05, -.06, lin('#2a5140', 0), ''); f.box('paint', a + .17, .95, -.06, a + .8, 2, -.05, lin('#dfe2d8', 0), ''); }
    { const h = low[1], a = h.u, e = a + h.w; f.rect('display', a, .35, e, 2.55, -.26, [.5, .35, .25, .58]); f.box('paint', a, .35, -.25, e, 1, -.18, lin('#33302b', 0), ''); f.box('paint', a + .1, .45, -.18, a + .75, .9, -.17, lin('#a5452c', 0), ''); f.box('paint', a + .8, .6, -.18, e - .1, .82, -.17, lin('#d8d4c4', 0), ''); for (let i = -6; i < 9; i++) for (const s of [1, -1]) { const x0 = a + i * .2, y0 = 1.05, l = 1.4, p = s > 0 ? [x0, x0 + l] : [x0 + l, x0], t0 = Math.max(0, s > 0 ? (a - p[0]) / l : (p[0] - e) / l), t1 = Math.min(1, s > 0 ? (e - p[0]) / l : (p[0] - a) / l); if (t1 > t0) K.rod(f, [p[0] + s * l * t0, y0 + l * t0, -.19], [p[0] + s * l * t1, y0 + l * t1, -.19], .014, 'wood', 4, lin('#7d5434')); } }
    for (const h of up.flat()) sash(f, h, WHITE, R, { rows: 3, back: .15, solid: .4 }); for (const i of [0, 2]) iron(K, f, up[0][i].u - .03, up[0][i].u + up[0][i].w + .03, 3.75, .05, .85); slab(K, f, U[1] - .85, U[1] + .85, 3.72, .5, PALE, []); iron(K, f, U[1] - .85, U[1] + .85, 3.72, .5, .9, .5); for (const x of [-.55, .1]) f.box('paint', U[1] + x, 4.5, .5, U[1] + x + .48, 4.68, .7, lin('#7a3226'), '');
    f.box('trim', 0, 6.45, 0, L, 6.6, .05, PALE, ''); for (const u of U) { const a = Math.max(.03, u - .75), e = Math.min(L - .03, u + .75); slab(K, f, a, e, 6.72, .5, PALE, []); iron(K, f, a, e, 6.72, .5, .9, .5); } f.box('paint', U[2] - .35, 7.45, .5, U[2] + .35, 7.63, .7, lin('#7a3226'), ''); f.mould('trim', [[0, T - .25], [.1, T - .22], [.3, T - .08], [.34, T], [0, T]], 0, L, 0, PALE); }
  // Ends of the two arcades, each with one arch and tall windows behind a rail
  for (const [n, id, mat, col, spring] of [['left', LEFT, 'plaster', OLD, 2.45], ['right', RIGHT, 'ashlar', GREY, 2.5]]) if (g[n]) { const f = g[n], L = f.length, R = random(62), T = high(id) - H[n].y, w = L - 1.3, r = w / 2, m = L / 2, up = [4.65, 7.7].filter(v => v + 2.1 < T).map(v => hole(m, v, n === 'left' ? 1.05 : 1.3, 2.1)); K.c = PALE; wall(f, mat, 0, L, -1.5, T, [hole(m, -1.5, w, spring + 1.5 + r, r), ...up], col, { depth: .5 });
    for (const s of [-1, 1]) { f.box('ashlar', s > 0 ? L - .65 : 0, -1, -.5, s > 0 ? L : .65, spring, .04, GREY, ''); f.box('trim', s > 0 ? L - .72 : -.02, spring - .16, -.55, s > 0 ? L + .02 : .72, spring, .1, GREY, ''); } for (const [q, o] of [[.09, .03], [.24, .03]]) arc(K, f, m, spring, r + q, o, .09, 18); f.box('trim', 0, 4.15, 0, L, 4.3, .08, GREY, '');
    for (const h of up) { sash(f, h, WHITE, R, { rows: 3, back: .15 }); surround(f, h, PALE, .2, .05, true); iron(K, f, h.u - .03, h.u + h.w + .03, h.v, .06, .85); } }
  for (const [x, z] of POLES) { const e = H.back.e, d = Math.atan2(e[1][1] - e[0][1], e[1][0] - e[0][0]), f = new Frame(B, [x, W.ground(x, z), z], [Math.cos(d), 0, Math.sin(d)], [-Math.sin(d), 0, Math.cos(d)]), R = 1.6, E = 2.5, T0 = 3.15, P = [[-R, R], [R, R], [R, -R], [-R, -R]]; f.box('paint', -.4, 0, -.4, .4, .06, .4, lin('#b9b9b4'), 'b'); K.rod(f, [0, .05, 0], [0, T0, 0], .03, 'metal', 8, lin('#c9c9c4'));
    P.forEach((p, i) => { const q = P[(i + 1) % 4], a = f.p(p[0], E, p[1]), b = f.p(q[0], E, q[1]), t = f.p(0, T0, 0), a1 = f.p(p[0], E - .24, p[1]), b1 = f.p(q[0], E - .24, q[1]); for (const l of [[a, b, t], [b, a, t]]) B.poly('paint', l, [[0, 0], [1, 0], [.5, 1]], CLOTH); B.quad('paint', a1, b1, b, a, 0, 0, 1, 1, CLOTH); B.quad('paint', b1, a1, a, b, 0, 0, 1, 1, CLOTH); K.rod(f, [0, T0 - .04, 0], [p[0] * .98, E - .03, p[1] * .98], .012, 'metal', 4, IRON); }); }
  K.c = c;
}
