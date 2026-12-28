// Praza de Mazarelos: Facultade de Filosofía (the Jesuits' former Casa de Exercitantes), with its two coats of arms above the door, and the
// monument to Eugenio Montero Ríos (Mariano Benlliure, 1916). Layout of the front and proportions of both read from photographs.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { CORNICE, scale } from './baroque.js';
import { random, sash, surround, wall } from './houses.js';
import { ring } from './faculty.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = lin('#dfddd6'), WOOD = lin('#4a2322'), FRAME = lin('#7a6248'), IRON = lin('#2b1f1d'), RUBBLE = lin('#8d8a86'), BRONZE = lin('#33413a'), DARK = [.03, .035, .04, .9], both = [-1, 1];
const ID = 193107419, A = [288.98, 246.2], Z = [293.37, 274.23], EAVE = 16.9, DOOR = 14.7, SPOT = [273.1, 264.8];
const level = W => W.ground(289.6, 260.8) + .02, H = (u, v0, v1, w) => ({ u: u - w / 2, v: v0, w, h: v1 - v0 });
export function planMazarelos(W) {
  const f = Frame.wall(null, ...A, ...Z, 0), y = level(W), on = (x, z) => { const u = (x - A[0]) * f.t[0] + (z - A[1]) * f.t[2], w = (x - A[0]) * f.n[0] + (z - A[1]) * f.n[2]; return u > -1 && u < f.length + 1 && Math.abs(w) < .8; };
  for (const b of W.buildings) if (b.id === ID) { b.h = y + EAVE - b.y; b.look = { m: 'p', up: 'www', f: 'k', plain: 1 }; b.fit = b.done = 1; b.sides = null; b.skip = s => on(s.ax, s.az) && on(s.bx, s.bz); const v = b.roof?.v; if (v) { let t = 0; for (let i = 2; i < v.length; i += 3) t = Math.max(t, v[i]); if (t > 4.8) for (let i = 2; i < v.length; i += 3) v[i] *= 4.8 / t; } }
  for (let x = -2.7; x <= 2.7; x += .25) for (let z = -2.7; z <= 2.7; z += .25) { const c = W.cell(SPOT[0] + x, SPOT[1] + z); if (c >= 0) W.solid[c] = 1; }
}
// Shield with quarters, its border and a wreath of leaves
const shield = (K, f, u, v, r, w, leaves) => { const c = K.c, P = [[-.8, 1], [-.86, .1], [-.5, -.7], [0, -1.05], [.5, -.7], [.86, .1], [.8, 1]].map(([a, b]) => [u + a * r, v + b * r]); f.B.poly('carved', P.map(p => f.p(...p, w)), P, c, f.n); P.forEach((p, i) => K.rod(f, [...p, w - .04], [...P[(i + 1) % P.length], w - .04], .07, 'carved', 8)); f.box('carved', u - .02, v - r, w, u + .02, v + r, w + .04, c); f.box('carved', u - .82 * r, v + .06, w, u + .82 * r, v + .1, w + .04, c); for (const s of both) for (const e of both) { K.ball(f, u + s * r * .4, v + e * r * .42, w + .01, r * .17, 8, 1.3); K.ball(f, u + s * r * .4, v + e * r * .42 + r * .2, w + .02, r * .09, 6); } if (leaves) for (let i = 0; i < 19; i++) { const a = Math.PI * (1.3 * i / 18 - .15); for (const d of [1.22, 1.42]) K.ball(f, u - Math.cos(a) * r * d, v + r * .15 - Math.sin(a) * r * d * 1.12, w - .06, .075, 6); } };
function portal(K, f, m, c) {
  // Granite field behind the lower arms, door surround with stepped shoulders
  f.box('ashlar', m - 2.05, 3.9, 0, m + 2.05, 6.4, .05, c); for (const s of both) { f.box('trim', m + s * 1.52 - .27, 0, 0, m + s * 1.52 + .27, 3.4, .1, c); f.box('trim', m + s * 1.68 - .2, 2.6, 0, m + s * 1.68 + .2, 4, .16, c); f.box('trim', m + s * 1.1 - .55, 3.85, 0, m + s * 1.1 + .55, 4.05, .24, c); } f.box('trim', m - 1.75, 3.4, 0, m + 1.75, 3.85, .14, c);
  // Lower arms: an archbishop's hat with cords and tassels, helmet and scrolls
  shield(K, f, m, 5.35, .62, .34, false); ring(K, f, m, 5.35, .3, .86, .09, 22, 1.12); K.volute(f, m, 4.35, .1, .24, 1, .34); f.box('carved', m - .16, 3.9, 0, m + .16, 4.5, .4, c);
  f.box('ashlar', m - 1.1, 6.4, 0, m + 1.1, 8.2, .06, c);
  for (const s of both) { K.rod(f, [m, 6.55, .3], [m + s * 1.05, 6.05, .26], .12, 'carved', 8); K.volute(f, m + s * 1.3, 5.95, .05, .3, s, .24); for (const [d, v] of [[1, 5.05], [1.28, 5], [1.56, 5.1]]) { K.rod(f, [m + s * (d * .7 + .4), 5.95, .16], [m + s * d, v, .16], .04, 'carved', 6); f.lathe('carved', [[.05, .42], [.1, .36], [.07, .3], [.13, 0], [0, 0]], m + s * d, v - .5, .16, 9, c); } for (const [d, v, r, t] of [[.75, 4.5, .24, 1], [1, 6.5, .26, -1], [.8, 7.05, .24, 1], [.72, 7.7, .3, -1], [1.02, 7.35, .2, 1]]) { K.volute(f, m + s * d, v, .06, r, s * t, .3); K.ball(f, m + s * d * 1.05, v + .1, .3, .09, 6); } }
  f.lathe('carved', [[.62, 0], [.66, .12], [.4, .2], [.36, .42], [.2, .5]], m, 6.35, .1, 18, c, 0, Math.PI); f.box('carved', m - .05, 6.5, .1, m + .05, 7, .5, c); f.box('carved', m - .16, 6.72, .1, m + .16, 6.82, .5, c); f.lathe('carved', [[.4, 0], [.62, .14], [.58, .32], [.44, .36]], m, 7.2, .05, 18, c, 0, Math.PI);
  // Upper arms: royal shield on a rounded cartouche with rosettes, band and crown
  const O = Array.from({ length: 24 }, (_, i) => { const a = Math.PI * 2 * i / 24; return [m + Math.cos(a) * 1.25, 8.75 + Math.sin(a) * 1.18]; }); f.B.poly('carved', O.map(p => f.p(...p, .2)), O, c, f.n); O.forEach((p, i) => K.rod(f, [...p, .1], [...O[(i + 1) % 24], .1], .12, 'carved', 8)); shield(K, f, m, 9, .52, .34, true); f.box('carved', m - .62, 7.52, 0, m + .62, 7.82, .3, c); for (let i = 0; i < 7; i++) f.box('carved', m - .5 + i * .155, 7.59, .3, m - .46 + i * .155, 7.75, .33, c);
  for (const s of both) { ring(K, f, m + s * 1.05, 8.05, .2, .24, .07, 14); K.ball(f, m + s * 1.05, 8.05, .24, .11, 8); K.volute(f, m + s * 1.32, 9.05, .05, .24, s, .24); K.volute(f, m + s * 1.05, 9.8, .05, .28, -s, .26); } f.lathe('carved', [[.44, 0], [.48, .12], [.42, .2], [.52, .5], [.4, .74], [.12, .84]], m, 9.95, .08, 18, c, 0, Math.PI); for (let i = 0; i < 5; i++) { const a = Math.PI * (i + .5) / 5; K.ball(f, m - Math.cos(a) * .5, 10.52, .08 + Math.sin(a) * .5, .1, 7, 1.4); }
}
export function filosofia(B, K, W, c) {
  const y = level(W), f = Frame.wall(B, ...A, ...Z, y), L = f.length, m = DOOR, R = random(ID), far = [-10.2, -5.6, 5.6, 10.2].map(d => m + d), all = [far[0], far[1], m - 1.95, m + 1.95, far[2], far[3]].filter(u => u > 1.2 && u < L - 1.2), side = all.filter(u => Math.abs(u - m) > 3);
  const door = H(m, .1, 3.4, 2.5), low = side.map(u => H(u, .85, 3.6, 1.45)), one = side.map(u => H(u, 5.95, 8.35, 1.5)), near = both.map(s => H(m + s * 1.95, 6.3, 8.1, 1.45)), two = all.map(u => H(u, 10, 12.2, 1.4)), top = all.map(u => H(u, 13.65, 15.4, 1.3));
  wall(f, 'rubble', 0, L, -3, 5, [door, ...low], RUBBLE, { depth: .45 });
  // Plaster over the rubble from 2.45 m up, in strips around the openings
  { const O = [door, ...low].sort((a, b) => a.u - b.u); let u = 0; for (const h of O) { f.rect('plaster', u, 2.45, h.u, 5, .02, WHITE); f.rect('plaster', h.u, h.v + h.h, h.u + h.w, 5, .02, WHITE); u = h.u + h.w; } f.rect('plaster', u, 2.45, L, 5, .02, WHITE); }
  wall(f, 'plaster', 0, L, 5, 9.2, [...one, ...near], WHITE, { depth: .4 }); wall(f, 'plaster', 0, L, 9.2, 13, two, WHITE, { depth: .4 }); wall(f, 'plaster', 0, L, 13, EAVE, top, WHITE, { depth: .4 });
  for (const u of [0, L - .55]) f.box('ashlar', u, -3, 0, u + .55, EAVE - .5, .03, c);
  for (const h of low) { f.rect('glass', h.u, h.v, h.u + h.w, h.v + h.h, -.4, DARK); surround(f, h, c, .24, .03); for (let i = 1; i < 8; i++) f.box('iron', h.u + h.w * i / 8 - .014, h.v, -.14, h.u + h.w * i / 8 + .014, h.v + h.h, -.11, IRON, ''); for (let i = 1; i < 5; i++) f.box('iron', h.u, h.v + h.h * i / 5 - .018, -.15, h.u + h.w, h.v + h.h * i / 5 + .018, -.1, IRON, ''); }
  // Windows with a stone transom; the granite around them runs on down to the storey below
  const cross = (h, t) => { const p = h.v + h.h * t; sash(f, { ...h, h: h.h * t }, FRAME, R, { rows: 3, back: .2 }); sash(f, { ...h, v: p, h: h.h * (1 - t) }, FRAME, R, { rows: 2, back: .2 }); f.box('trim', h.u - .22, p - .09, -.25, h.u + h.w + .22, p + .09, .16, c, ''); surround(f, h, c, .2, .03); }; for (const h of one) { cross(h, .64); f.box('ashlar', h.u - .2, 5.1, 0, h.u + h.w + .2, h.v - .1, .03, c); } for (const h of two) cross(h, .64); for (const h of top) cross(h, .64); for (const h of near) { sash(f, h, FRAME, R, { rows: 3, back: .2 }); surround(f, h, c, .24, .05); }
  // Door with one leaf of raised panels open
  f.rect('glass', door.u, door.v, door.u + door.w, door.v + door.h, -.44, DARK); f.box('wood', door.u, door.v, -.38, m - .02, door.v + door.h, -.3, WOOD); for (let i = 0; i < 2; i++) for (let j = 0; j < 6; j++) f.box('wood', door.u + .1 + i * .57, door.v + .1 + j * .53, -.3, door.u + .58 + i * .57, door.v + .52 + j * .53, -.25, WOOD); portal(K, f, m, c);
  f.box('trim', 0, EAVE - .75, 0, L, EAVE - .5, .1, c); f.mould('trim', scale(CORNICE, .5), 0, L, EAVE - .5, c, true, .02);
}
// Outline [distance, height] turned into a slab 2h thick along the frame's depth
const slab = (f, m, P, h, c) => { for (const s of both) { const q = s > 0 ? P.slice().reverse() : P; f.B.poly(m, q.map(p => f.p(s * h, p[1], p[0])), q, c); } for (let i = 1; i < P.length - 1; i++) { const [a, b] = [P[i], P[i + 1]]; f.B.poly(m, [f.p(-h, a[1], a[0]), f.p(h, a[1], a[0]), f.p(h, b[1], b[0]), f.p(-h, b[1], b[0])], [[0, 0], [2 * h, 0], [2 * h, 1], [0, 1]], c); } };
export function montero(B, K, W, c) {
  const y = W.ground(...SPOT) - .02, t = new Frame(B, [SPOT[0], y, SPOT[1]], [0, 0, 1], [-1, 0, 0]), step = (r, a, b, m = 'trim', k = c) => t.box(m, -r, a, -r, r, b, r, k, '');
  step(3.15, -.6, .16); step(2.85, -.6, .3); K.prism(t, 4, 1, 0, 0, 'trim'); for (let i = 0; i < 4; i++) {
    // Bench, sloping back in three courses, bronze relief, inscription field
    const g = t.turn(Math.PI / 2 * i), Q = [[2.4, .3], [2.35, .72], [2.42, .74], [2.42, .84], [1.9, .8], [1.72, 1.3], [1.7, 1.32], [1.5, 1.72], [1.3, 2.02], [1.05, 2.28], [.98, 2.4], [.95, 2.95]]; for (let j = 1; j < Q.length; j++) { const [p, v] = Q[j - 1], [q, w] = Q[j]; B.poly('trim', [g.p(-p, v, p), g.p(p, v, p), g.p(q, w, q), g.p(-q, w, q)], [[-p, v], [p, v], [q, w + Math.abs(p - q)], [-q, w + Math.abs(p - q)]], c); }
    g.box('metal', -.62, 2.44, .9, .62, 2.86, 1.0, BRONZE, ''); const k = K.c; K.c = BRONZE; for (let j = 0; j < 5; j++) K.ball(g, -.46 + j * .23, 2.64 + (j % 2) * .05, 1.0, .08, 7, 1.5); K.c = k; if (i % 2 === 0) for (const [n, v] of [[8, 3.72], [9, 3.52]]) for (let j = 0; j < n; j++) { const u = (j - (n - 1) / 2) * .1; g.box('metal', u - .025, v, .74, u + .025, v + .12, .765, BRONZE, ''); }
    // Scrolled arm of the bench on each corner, with a consol above and a bronze figure
    const d = t.turn(Math.PI / 2 * i + Math.PI / 4); slab(d, 'trim', [[0, .3], [3.75, .3], [3.75, 1.12], [3.66, 1.24], [3.1, 1.26], [2.86, 1.34], [2.66, 1.6], [2.5, 1.86], [2.3, 1.94], [1.95, 2.05], [1.68, 2.3], [1.55, 2.75], [0, 2.95]], .2, c); K.rod(d, [-.24, 2.62, 1.52], [.24, 2.62, 1.52], .2, 'trim', 14); for (const s of both) K.ball(d, s * .24, 2.62, 1.52, .12, 8); K.rod(d, [-.21, 1.98, 1.98], [.21, 1.98, 1.98], .1, 'trim', 10);
    K.c = BRONZE; const o = (a, b, r) => K.rod(d, a, b, r, 'metal', 9), e = (p, r, q = 1) => K.ball(d, ...p, r, 10, q); e([0, 3.3, 1.12], .19); o([0, 3.3, 1.12], [.04, 3.72, 1.2], .15); e([.04, 3.74, 1.2], .16); e([.06, 3.98, 1.28], .11, 1.2); for (const s of both) { o([s * .1, 3.28, 1.15], [s * .16, 3.42, 1.42], .08); e([s * .16, 3.42, 1.42], .08); o([s * .16, 3.42, 1.42], [s * .12, 3.14, 1.4], .065); o([s * .16, 3.72, 1.2], [s * .24, 3.5, 1.28], .055); o([s * .24, 3.5, 1.28], [s * .06, 3.45, 1.42], .05); } K.c = k;
  }
  step(1.08, 2.95, 3.04); step(1.16, 3.04, 3.12); step(.74, 3.12, 4.02); step(.8, 4.02, 4.1); step(.62, 4.1, 4.28, 'metal', BRONZE); const k = K.c; K.c = BRONZE; K.statue(t, 0, 4.28, 0, 2.75, { m: 'metal', c: BRONZE }); K.rod(t, [.36, 5.75, .32], [.62, 5.4, .4], .1, 'metal', 8); t.box('metal', .2, 5.45, .3, .52, 5.9, .42, BRONZE, ''); K.c = k;
}
