// South side of Praza do Toural, from photographs on Flickr found through Openverse: the granite house of three bays whose middle bay stands forward
// under a round pediment with the arms, and the arcaded corner house at its left.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { CORNICE, scale } from './baroque.js';
import { H, flatter, level, on, plane } from './chapels.js';
import { balcony, door, railing, random, sash, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = lin('#ebe9e2'), DOOR = lin('#23241f'), SHOP = lin('#3b2c22'), IRON = lin('#1a1b1d'), DARK = [.07, .06, .05, .7], both = [-1, 1];
const ID = 1234150308, CORNER = 1188578255, EAVE = 266.6, E0 = [49.36, 353.6], E1 = [46.6, 354.33], M0 = [46.37, 353.5], M1 = [43.27, 354.36], W0 = [43.49, 355.14], W1 = [40.27, 356], EDGES = [[E0, E1], [E1, M0], [M0, M1], [M1, W0], [W0, W1]], SHOWN = { 1188578255: 265.9, 1188578256: 266.7, 1188578257: 270, 1188578254: 266.4, 1188578253: 266.9, 1234150311: 262.5 };
export function planPediment(W) {
  for (const b of W.buildings) {
    if (SHOWN[b.id]) { b.h = SHOWN[b.id] - b.y; b.fit = 1; flatter(b, 2.4); }
    if (b.id === CORNER) { b.pass = 1; b.skip = on([[63.09, 346.72], [63.57, 349.85]]); } // the passage comes out through the short side towards the square
    if (b.id !== ID) continue; b.h = EAVE - b.y; b.fit = b.done = 1; b.look = { m: 's', up: 'ww', f: 'w', plain: 1 }; flatter(b, 1.8); const e = EDGES.map(on), r = b.r[0], n = r.length / 2; b.skip = s => e.some(q => q(s));
    b.flush = i => { const j = (i + 1) % n, p = [r[2 * i], r[2 * i + 1]], q = [r[2 * j], r[2 * j + 1]]; return b.skip({ ax: p[0], az: p[1], bx: q[0], bz: q[1] }) || b.skip({ ax: q[0], az: q[1], bx: p[0], bz: p[1] }); };
  }
}
export function bays(B, K, W, c) {
  const y = level(W, [E0, W1]), T = EAVE - y, G = T * .325, U = T * .635, R = random(ID), near = K.fine; K.c = c;
  const piece = (a, b) => { const f = Frame.wall(B, ...a, ...b, y).shift(0, 0, .03); f.length = Math.hypot(b[0] - a[0], b[1] - a[1]); return f; };
  [[E0, E1], [M0, M1], [W0, W1]].forEach(([a, b], i) => {
    const f = piece(a, b), L = f.length, m = L / 2, mid = i === 1, w = mid ? 1.3 : 1.2, low = H(m, .06, i ? 2 : 1.7, G - .75), one = H(m, G + .22, w, 2.55), two = H(m, U + .12, w, 2.55);
    wall(f, 'ashlar', 0, L, -1.5, G, [low], c, { depth: .45 }); wall(f, 'ashlar', 0, L, G, U, [one], c, { depth: .3 }); wall(f, 'ashlar', 0, L, U, T, [two], c, { depth: .3 });
    // Ground floor in raised courses, with a flat arch of wedge stones over the opening
    for (let v = 0; v < G - .75; v += .46) for (const [p, q] of [[0, low.u], [low.u + low.w, L]]) f.box('ashlar', p, v + .03, 0, q, v + .43, .05, c); for (let k = -4; k <= 4; k++) { const s = low.w / 8, x = m + k * s, d = k * .05; f.B.poly('ashlar', [[x - s * .46, low.v + low.h], [x + s * .46, low.v + low.h], [x + s * .46 + d, G - .16], [x - s * .46 + d, G - .16]].map(p => f.p(...p, .055)), [[0, 0], [.4, 0], [.4, .5], [0, .5]], c, f.n); }
    if (!i) door(f, low, DOOR, R); else { f.rect('glass', low.u, low.v, low.u + low.w, low.v + low.h, -.34, DARK); f.box('paint', low.u, low.v + low.h - .55, -.34, low.u + low.w, low.v + low.h, -.2, i === 1 ? WHITE : SHOP, ''); for (const k of [0, .5, 1]) f.box('paint', low.u + (low.w - .07) * k, low.v, -.36, low.u + (low.w - .07) * k + .07, low.v + low.h, -.24, SHOP, ''); }
    for (const h of [one, two]) { sash(f, h, WHITE, R, { rows: 7, solid: 0 }); surround(f, h, c, .15, .03, false); if (mid) balcony(f, .05, L - .05, h.v, c, .62); else railing(f, h.u + .02, h.u + h.w - .02, h.v + .02, -.1, -.03, .92); }
    f.box('trim', 0, G - .12, 0, L, G + .05, .09, c); if (!mid) { f.box('trim', 0, U - .1, 0, L, U + .04, .06, c); for (let u = .12; u < L - .1; u += .27) f.box('trim', u, T - .5, 0, u + .14, T - .32, .14, c); f.mould('trim', scale(CORNICE, .5, .45), 0, L, T - .32, c, true); f.box('trim', 0, T, -.5, L, T + .1, .22, c, ''); }
    if (!mid) return;
    for (const u of [0, L]) f.box('ashlar', u ? L - .02 : 0, -1.5, -.86, u || .02, T + .3, 0, c, '');
    // Round pediment: straight shoulders, then half an ellipse as wide as the bay
    const N = near ? 24 : 12, V = T + .3, P = Array.from({ length: N + 1 }, (_, j) => [m + Math.cos(Math.PI * j / N) * m, V + Math.sin(Math.PI * j / N) * 1.95]), O = [[0, T - .01], [L, T - .01], ...P]; B.poly('ashlar', O.map(p => f.p(...p, 0)), O, c, f.n); B.poly('ashlar', O.slice().reverse().map(p => f.p(...p, -.55)), O.slice().reverse(), c, f.n.map(x => -x));
    for (let j = 0; j < N; j++) { const [p, q] = [P[j], P[j + 1]], n = [(p[0] + q[0]) / 2 - m, (p[1] + q[1]) / 2 - V], l = Math.hypot(...n); plane(B, 'trim', [f.p(...p, -.6), f.p(...q, -.6), f.p(...q, .1), f.p(...p, .1)], f.t.map((x, k) => x * n[0] / l + (k === 1 ? n[1] / l : 0)), c); for (const [w, r] of [[.1, .1], [.03, .13]]) K.rod(f, [...p, w], [...q, w], r, 'trim', 7); }
    // Arms: crowned shield of four quarters among leaves
    const v = T + .55, S = [[-.42, .55], [-.44, -.2], [-.28, -.5], [0, -.66], [.28, -.5], [.44, -.2], [.42, .55]].map(([a, b]) => [m + a, v + b]); B.poly('carved', S.map(p => f.p(...p, .2)), S, c, f.n); S.forEach((p, j) => K.rod(f, [...p, .14], [...S[(j + 1) % 7], .14], .07, 'carved', 6)); f.box('carved', m - .025, v - .6, .2, m + .025, v + .52, .25, c); f.box('carved', m - .42, v - .03, .2, m + .42, v + .02, .25, c);
    for (const [a, b] of [[-.21, .27], [.21, .27], [-.2, -.26], [.2, -.26]]) K.ball(f, m + a, v + b, .2, .1, 7); f.box('carved', m - .4, v + .62, 0, m + .4, v + .76, .26, c); for (let j = -2; j < 3; j++) { K.rod(f, [m + j * .16, v + .76, .16], [m + j * .19, v + .95, .18], .035); K.ball(f, m + j * .19, v + 1, .18, .065, 6); } if (near) for (const s of both) for (let j = 0; j < 6; j++) { K.ball(f, m + s * (.58 + (j % 2) * .06), v + .5 - j * .2, .08, .1, 6, .8); K.volute(f, m + s * .62, v - .45, 0, .16, s, .14); }
  });
  // Corner house: the arch of its short side
  const N0 = [69.34, 345.85], N1 = [63.09, 346.72], S1 = [63.57, 349.85], g = piece(N1, S1), l = g.length, o = H(l * .5, 0, 2.1, 3.3, 1.05), rise = Math.max(W.ground(...N0), W.ground(...N1)) - y; g.o[1] += rise; wall(g, 'ashlar', 0, l, -1.5, 4.16, [{ ...o, v: -1.5, h: o.h + 1.5 }], c, { depth: .5 }); for (const u of [o.u, o.u + o.w]) g.box('trim', u - .16, 2.1, -.4, u + .16, 2.28, .07, c, '');
  { const top = SHOWN[CORNER] - y - rise, k = (top - 4.16) / 2, up = [0, 1].map(i => H(l * .5, 4.16 + k * i + .65, .95, 1.5)); wall(g, 'ashlar', 0, l, 4.16, top, up, c, { depth: .28 }); for (const h of up) { sash(g, h, WHITE, R, { rows: 4, solid: 0 }); surround(g, h, c, .15, .03); } for (const v of [4.1, 4.16 + k]) g.box('trim', 0, v, 0, l, v + .12, .06, c); }
  // Stone pillars with balls at both ends of the roof
  for (const [a, b, u] of [[E0, E1, .3], [W0, W1, 3.03]]) { const f = piece(a, b); f.box('trim', u - .24, T + .1, -.4, u + .24, T + .4, .1, c, ''); f.box('ashlar', u - .16, T + .4, -.31, u + .16, T + 1.25, .01, c, ''); f.box('trim', u - .23, T + 1.25, -.38, u + .23, T + 1.36, .08, c, ''); f.lathe('trim', [[.17, 0], [.09, .12], [.08, .3], [.13, .36]], u, T + 1.36, -.15, 12, c); K.ball(f, u, T + 1.92, -.15, .22, 12); }
  const e = piece(W0, W1); e.box('iron', e.length - .06, .1, .04, e.length + .04, T - .4, .14, IRON, '');
}
