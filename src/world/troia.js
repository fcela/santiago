// Rúa da Troia, from photographs on Wikimedia Commons: no. 15 with its gallery above the cornice, the corner house of Rúa das Campás de San Xoán whose white top floor
// stands out over the street, and the house with arched windows and a green gallery beside Casa da Troia.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { H, on } from './chapels.js';
import { door, gallery, railing, random, sash, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = lin('#eeece7'), FRAME = lin('#e8e6df'), GREEN = lin('#1f3d38'), BLACK = lin('#1b1c1d'), GREY = lin('#8f9496'), LEAF = ['#3f6a2c', '#55803a', '#c22a35', '#d8434e', '#a81f3f'].map(h => lin(h));
const CORNER = 193126885, FIFTEEN = 193124502, ARCHED = 193126870, OUT = .5;
const E = { south: [[174.8, -110.8], [177.5, -112.7]], street: [[177.5, -112.7], [173.1, -118.6]], campas: [[173.1, -118.6], [167, -115]], fifteen: [[168.9, -127.7], [165.8, -137.8]], arched: [[179.2, -103.9], [174.8, -110.8]] };
const len = ([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1]), near = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < .4;
export function planTroia(W) {
  for (const b of W.buildings) if (b.id === CORNER) { b.h = W.ground(175.3, -115.6) + 8.75 - b.y; b.fit = b.done = 1; const s = [on(E.south), on(E.street), on(E.campas)], L = len(E.street), n = [-(E.street[1][1] - E.street[0][1]) / L, (E.street[1][0] - E.street[0][0]) / L], r = [...b.r[0]];
      for (let i = 0; i < r.length; i += 2) if (E.street.some(p => near(p, [r[i], r[i + 1]]))) { r[i] += n[0] * OUT; r[i + 1] += n[1] * OUT; } b.r = [r, ...b.r.slice(1)]; b.skip = (...a) => s.some(f => f(...a)) || wide(...a); }
    else if (b.id === FIFTEEN) { b.h = W.ground(167.4, -132.7) + 11.3 - b.y; b.fit = b.done = 1; b.skip = on(E.fifteen); } else if (b.id === ARCHED) { b.fit = b.done = 1; b.skip = on(E.arched); }
}
export function campas(B, K, W, c) {
  K.c = c; const R = random(15), at = (e, mid) => Frame.wall(B, ...e[0], ...e[1], mid);
  { const y = W.ground(167.4, -132.7), f = at(E.fifteen, y), L = len(E.fifteen), low = [H(1.45, .1, 1.25, 2.6), H(4.68, 0, 1.25, 2.75), H(8.15, .35, .95, .95)], one = [2.05, 5.25, 8.4].map(u => H(u - .52, 3.2, 1.05, 1.42)), two = [2.1, 5.27, 8.4].map(u => H(u - .5, 5.75, 1, 1.9));
    wall(f, 'plaster', 0, L, -1.2, 2.98, low, WHITE, { depth: .3 }); wall(f, 'plaster', 0, L, 2.98, 5.3, one, WHITE, { depth: .28 }); wall(f, 'plaster', 0, L, 5.3, 11.3, two, WHITE, { depth: .28 });
    for (const h of [...low, ...one, ...two]) surround(f, h, c, .24, .05); door(f, low[0], BLACK, R); sash(f, low[1], FRAME, R, { rows: 4, solid: .3 }); sash(f, low[2], BLACK, R, { rows: 2 }); for (const h of one) sash(f, h, FRAME, R, { rows: 4 }); for (const h of two) sash(f, h, FRAME, R, { rows: 3, solid: .55 });
    for (const h of [low[1], low[2]]) { for (let u = h.u + .1; u < h.u + h.w; u += .14) f.box('iron', u - .009, h.v, .02, u + .009, h.v + h.h, .04, BLACK, ''); for (let v = h.v + .18; v < h.v + h.h; v += .32) f.box('iron', h.u, v, .02, h.u + h.w, v + .02, .045, BLACK, ''); }
    let u = 0; for (const h of [low[0], low[1], { u: L + .24, w: 0 }]) { f.box('ashlar', u, -1.2, 0, h.u - .24, .5, .05, c, ''); u = h.u + h.w + .24; } f.box('trim', 0, 5.2, 0, L, 5.42, .07, c, ''); for (const u of [0, L - .4]) f.box('ashlar', u, -1.2, 0, u + .4, 11.3, .06, c, '');
    f.box('ashlar', 0, 7.95, 0, L, 8.2, .12, c, ''); f.box('trim', -.05, 8.2, 0, L + .05, 8.42, .5, c, ''); const g = f.shift(0, 0, -.02); gallery(g, 1.6, 9, 8.62, 11.3, FRAME, R, .5); f.box('roof', 1.35, 11.3, -1.2, 9.25, 11.42, .85, lin('#8d5a42'), ''); }
  { const y = W.ground(175.3, -115.6), f = at(E.street, y), L = len(E.street), low = [H(1.25, 1.1, .85, 1.25), H(2.85, 1.1, .85, 1.25), H(5.1, .05, 1.05, 2.35)], one = [.95, 2.95, 5.15].map(u => H(u, 3.75, .95, 1.4)), two = [.9, 2.9, 5.1].map(u => H(u, 6.45, .95, 1.5));
    wall(f, 'ashlar', 0, L, -1.2, 3.1, low, c, { depth: .32 }); wall(f, 'ashlar', 0, L, 3.1, 5.55, one, c, { depth: .3 }); const j = f.shift(0, 0, OUT); wall(j, 'plaster', 0, L, 5.8, 8.75, two, WHITE, { depth: .25 });
    for (const h of [low[0], low[1], ...one]) sash(f, h, GREEN, R, { rows: 3 }); for (const h of two) sash(j, h, GREEN, R, { rows: 3 }); door(f, low[2], GREEN, R);
    // The jetty: a sloping white underside with a green board along its lower edge, closed at both ends
    B.poly('plaster', [f.p(0, 5.5, 0), f.p(L, 5.5, 0), f.p(L, 5.8, OUT), f.p(0, 5.8, OUT)], [[0, 0], [L, 0], [L, .6], [0, .6]], WHITE); f.box('paint', 0, 5.72, OUT - .04, L, 5.92, OUT + .05, GREEN, ''); f.box('trim', 1.05, 2.72, .02, 2.05, 3.02, .07, lin('#5a4630'), ''); f.box('paint', 2.28, 1.1, .02, 2.68, 2.2, .05, lin('#5a3a26'), '');
    const face = (e, mid, holes, u0) => { const g = at(e, mid), l = len(e); wall(g, 'ashlar', 0, l, -1.3, 3.1, holes[0], c, { depth: .3 }); wall(g, 'ashlar', 0, l, 3.1, 5.8, holes[1], c, { depth: .3 }); wall(g, 'ashlar', 0, l, 5.8, 8.75, holes[2], c, { depth: .3 }); for (const h of holes.flat()) sash(g, h, GREEN, R, { rows: 3, solid: h.h > 1.8 ? .6 : 0 }); const a = u0 ? l : 0, b = u0 ? l + OUT : -OUT; g.box('plaster', Math.min(a, b), 5.75, -.25, Math.max(a, b), 8.75, 0, WHITE, ''); return g; };
    const g = face(E.campas, y, [[H(1.5, 1.15, 1.65, 1.35)], [H(1.45, 3.75, 1.65, 1.5)], [H(1.2, 6.5, 1.5, 1.45)]], 0); g.box('plaster', .55, .42, 0, 3.9, 1.05, .02, WHITE, ''); g.box('plaster', .55, -1.2, 0, 3.9, .42, .02, GREY, ''); g.box('trim', .2, 3.15, .01, 1.42, 3.62, .035, lin('#e6d9cb'), '');
    face(E.south, y, [[H(1.55, 1, 1.25, 1.3)], [H(1.6, 3.7, .95, 1.35)], [H(.3, 6.5, .8, 1.25), H(1.6, 5.95, .95, 2.05)]], 1); }
  { const y = W.ground(177, -107.3), f = at(E.arched, y), L = len(E.arched), top = 271.1 + 14.9 - y, us = [1.45, 4.1, 6.75], low = us.map(u => H(u, .05, 1.2, 2.85, .18)), one = us.map(u => H(u, 4.35, 1.1, 2.35, .16)), two = us.map(u => H(u, 7.75, 1.1, 2.25, .16));
    wall(f, 'plaster', 0, L, -1.2, 3.75, low, WHITE, { depth: .32 }); wall(f, 'plaster', 0, L, 3.75, 7.25, one, WHITE, { depth: .28 }); wall(f, 'plaster', 0, L, 7.25, top, two, WHITE, { depth: .28 }); for (const h of low) { surround(f, h, c, .25, .05); door(f, h, GREEN, R); }
    for (const h of [...one, ...two]) { surround(f, h, c, .25, .05); sash(f, h, GREEN, R, { rows: 4 }); railing(f, h.u - .02, h.u + h.w + .02, h.v, .02, .1, .95, BLACK); for (let i = K.fine ? 70 : 24; i--;) { const u = h.u - .15 + R() * (h.w + .3), v = h.v + .05 + R() * R() * .75, w = .12 + R() * .22, s = K.fine ? .07 : .12, a = R() * 3; f.B.poly('paint', [f.p(u - s, v, w), f.p(u, v - s, w + s * Math.sin(a)), f.p(u + s, v, w), f.p(u, v + s, w - s * Math.sin(a))], [[0, 0], [1, 0], [1, 1], [0, 1]], LEAF[v - h.v > .3 ? 2 + (R() * 3 | 0) : R() * 5 | 0]); } }
    f.box('trim', 0, 3.75, 0, L, 3.95, .06, c, ''); for (const u of [0, L - .35]) f.box('ashlar', u, -1.2, 0, u + .35, top, .06, c, ''); f.box('trim', .1, 10.75, 0, L - .1, 11.05, .62, c, ''); gallery(f, .2, L - .2, 11.05, top - .1, GREEN, R, .55); }
}
// The generic walls on the ends of the widened top floor of the corner house are drawn here instead
const wide = (() => { const L = len(E.street), n = [-(E.street[1][1] - E.street[0][1]) / L, (E.street[1][0] - E.street[0][0]) / L], p = E.street.map(q => [q[0] + n[0] * OUT, q[1] + n[1] * OUT]), t = [on([p[0], p[1]]), on([p[0], E.south[0]]), on([p[1], E.campas[1]])]; return (...a) => t.some(f => f(...a)); })();
