// Porta Faxeira, from photographs on Wikimedia Commons: the white corner house whose glazed gallery and iron balcony turn from the west side to the south.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { CORNICE, scale } from './baroque.js';
import { H, flatter, level, on, plane } from './chapels.js';
import { door, gallery, railing, random, sash, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = lin('#e6e5e0'), PLASTER = lin('#e4e2dc'), CREAM = lin('#cfc8b4'), WOOD = lin('#4a2f22'), DARK = [.05, .06, .065, .85];
const ID = 193113668, WEST = [[-33.8, 353.5], [-31.9, 358.4]], SOUTH = [[-31.9, 358.4], [-23.2, 357.5]], ANGLE = [[-23.2, 357.5], [-18.4, 354.9]], EAVE = 11.9;
const STEP = { 99091147: 3.7, 485422545: 3.75, 193113666: 2.8, 193113659: 3.2, 619252385: 3.3 }; // width of a window bay on the west side, where it differs from the usual one
export function planFaxeira(W) { for (const b of W.buildings) if (STEP[b.id] && b.look) b.look.step = STEP[b.id]; else if (b.id === ID) { b.h = level(W, SOUTH) + EAVE - b.y; b.fit = b.done = 1; b.look = { m: 'p#e4e2dc', up: 'www', f: 'w' }; flatter(b, 1.5); const e = [WEST, SOUTH, ANGLE].map(on); b.skip = s => e.some(q => q(s)); } }
// Ruela de Entrecercas behind the houses: a high rendered garden wall, a house end without windows, and white backs with granite frames
const BLIND = 193115456, LANE = [[-26.4, 337.4], [-23.3, 342.8], [-20.4, 346.9], [-17.6, 350.4]], GREY = lin('#9f9c93');
export function planLane(W) {
  for (const b of W.barriers) if (b.k === 'wall' && Math.hypot(b.p[0] + 32.28, b.p[1] - 293.46) < .1) { b.h = 3.3; b.c = GREY; }
  for (const b of W.buildings) { if ([193113666, 193113659, 193113670, 193113663].includes(b.id) && b.look) b.look.lane = 'p#dddbd4'; if (b.id === BLIND) { b.done = 1; b.look = { m: 'x', up: 'ww', f: 'w' }; const e = LANE.slice(1).map((q, i) => on([LANE[i], q])); b.skip = s => e.some(q => q(s)); } }
}
export function lanes(B, K, W, c) {
  const b = W.buildings.find(b => b.id === BLIND); for (let i = 1; i < LANE.length; i++) { const f = Frame.wall(B, ...LANE[i - 1], ...LANE[i], 0), g = Frame.wall(B, ...LANE[i], ...LANE[i - 1], 0), l = Math.hypot(LANE[i][0] - LANE[i - 1][0], LANE[i][1] - LANE[i - 1][1]), top = b.y + b.h, low = Math.min(W.ground(...LANE[i]), W.ground(...LANE[i - 1])) - .5, q = f.n[0] * (-28 - LANE[i][0]) + f.n[2] * (345 - LANE[i][1]) > 0 ? f : g; q.o[1] = 0; q.rect('plaster', 0, low, l, top, .01, GREY); q.box('iron', l * .7, low, .03, l * .7 + .1, top - .1, .13, lin('#7d8084'), 'b'); }
}
export function faxeira(B, K, W, c) {
  const y = level(W, SOUTH), R = random(ID), fr = e => [Frame.wall(B, ...e[0], ...e[1], y).shift(0, 0, .03), Math.hypot(e[1][0] - e[0][0], e[1][1] - e[0][1])], [w, l] = fr(WEST), [s, L] = fr(SOUTH), [d, D] = fr(ANGLE), M = 7.3; K.c = c;
  const front = (f, len, low, first, split) => { // four storeys, white plaster with granite round the openings
    wall(f, 'plaster', 0, len, -1.5, 3.5, low, PLASTER, { depth: .35 }); wall(f, 'plaster', 0, len, 3.5, split, first, PLASTER, { depth: .28 });
    f.box('ashlar', 0, -1.5, 0, len, .35, .05, c); f.mould('trim', scale(CORNICE, .35, .35), 0, len, EAVE - .25, c, true);
    for (const h of [...low, ...first]) surround(f, h, c, .2, .045, h.v > 1 && h.h < 2);
  }, up = (f, len, v, holes) => { wall(f, 'plaster', 0, len, v, EAVE, holes, PLASTER, { depth: .28 }); };
  const lw = [H(l / 2, .9, 1.9, 1.7)], ls = [H(1.6, .9, 1.5, 1.6), H(3.55, .08, 1.15, 2.6), H(5.4, .9, 1.2, 1.7), H(M, .9, 1.5, 1.7)], ld = [H(1.5, .9, 1.5, 1.7), H(3.8, .08, 1.3, 2.6)];
  const a = H(l / 2, 3.72, 1, 1.3), b = H(3.4, 3.72, 1.05, 1.3), m = H(M, 3.72, 1, 1.35);
  front(w, l, lw, [a], 5.25); front(s, L, ls, [b, m], 5.25); front(d, D, ld, [H(2.6, 3.8, 1.05, 2.3)], 6.4);
  const doors = [[w, l, H(l / 2, 5.42, 1.1, 2.45)], [s, L, H(3.4, 5.42, 1.1, 2.45)]], mid = [H(M, 6.25, 1.05, 1.65), H(M, 8.65, 1.05, 2.25)];
  up(w, l, 5.25, [doors[0][2]]); wall(s, 'plaster', 0, 5.6, 5.25, EAVE, [doors[1][2]], PLASTER, { depth: .28 }); wall(s, 'plaster', 5.6, L, 5.25, EAVE, mid, PLASTER, { depth: .28 }); up(d, D, 6.4, []);
  for (const [f, , h] of doors) { sash(f, h, WHITE, R, { rows: 5, solid: .5 }); surround(f, h, c, .2, .045, false); } for (const h of mid) { sash(s, h, WHITE, R, { rows: 4 }); surround(s, h, c, .22, .045); } s.box('trim', M - .75, 4.95, 0, M + .75, 6.25, .035, c); s.box('trim', M - .75, 7.9, 0, M + .75, 8.65, .035, c);
  for (const [f, h] of [[w, a], [s, b], [s, m]]) sash(f, h, WHITE, R, { rows: 3 }); sash(d, H(2.6, 3.8, 1.05, 2.3), WHITE, R, { rows: 5, solid: .45 });
  // Long balcony and gallery round the corner, second gallery on the angled side
  const j = .82; for (const [f, u0, u1, e] of [[w, .1, l + j * .9, 1], [s, -j * .9, 4.75, 0]]) { f.box('trim', u0, 5.16, 0, u1, 5.36, j, c, ''); f.box('trim', u0 + .1, 5.04, 0, u1 - .1, 5.16, j - .15, c, ''); railing(f, u0 + .05, u1 - .05, 5.36, .02, j - .06, 1); for (const u of e ? [.5, l - .3] : [.5, 2.4, 4.3]) f.box('trim', u - .1, 4.68, 0, u + .1, 5.06, .5, c); }
  gallery(w, .05, l + .62, 8.25, EAVE - .12, WHITE, R, .7); gallery(s, -.62, 4.75, 8.25, EAVE - .12, WHITE, R, .7); gallery(d, .15, D - .1, 6.75, 10.9, WHITE, R, .7); d.box('iron', .02, 10.88, 0, D + .03, 10.98, .86, lin('#3a4048'), ''); for (const [f, u0, u1] of [[w, -.05, l + .75], [s, -.75, 4.9]]) f.box('iron', u0, EAVE - .1, 0, u1, EAVE, .88, lin('#3a4048'), '');
  for (const [f, len] of [[w, l], [s, L], [d, D]]) for (const u of [0, len - .32]) f.box('trim', u, 0, 0, u + .32, f === d ? 6.6 : 5, .035, c, 'btd'); s.box('trim', 4.85, 8.1, 0, 5.2, EAVE - .3, .035, c, 'btd');
  // Dining room on the ground floor: dark windows, a door, menu boards and cream awnings
  for (const [f, holes] of [[w, lw], [s, ls], [d, ld]]) for (const h of holes) if (h.h > 2) door(f, h, WOOD, R); else { f.rect('glass', h.u, h.v, h.u + h.w, h.v + h.h, -.25, DARK); for (const k of [0, .5, 1]) f.box('paint', h.u + (h.w - .06) * k, h.v, -.27, h.u + (h.w - .06) * k + .06, h.v + h.h, -.18, WHITE, ''); for (const v of [0, h.h - .06]) f.box('paint', h.u, h.v + v, -.27, h.u + h.w, h.v + v + .06, -.18, WHITE, ''); }
  for (const u of [2.72, 4.45, 6.3]) s.box('paint', u - .24, 1.1, 0, u + .24, 2.2, .06, lin('#1f2a33'), '');
  for (const [f, u0, u1] of [[w, .2, l - .1], [s, .1, 4.4], [s, 4.6, L - .1], [d, .2, D - .2]]) { const P = [f.p(u0, 3.42, .05), f.p(u1, 3.42, .05), f.p(u1, 2.85, 1.7), f.p(u0, 2.85, 1.7)]; plane(B, 'paint', P, [0, 1, 0], CREAM); plane(B, 'paint', P.map(p => [p[0], p[1] - .015, p[2]]), [0, -1, 0], CREAM); f.box('paint', u0, 2.62, 1.68, u1, 2.86, 1.7, CREAM, ''); f.box('iron', u0, 3.4, 0, u1, 3.5, .12, lin('#77756c'), ''); for (const u of [u0 + .1, u1 - .1]) K.rod(f, [u, 2.3, .03], [u, 2.86, 1.65], .015, 'iron', 4); }
  // White gable of the attic behind the eave
  const g = s.shift(0, 0, -1.3), u = 5.2, r = 3.5, T = EAVE + .25, P = [[u - r, T], [u + r, T], [u, T + 1.75]]; B.poly('plaster', P.map(p => g.p(...p, 0)), P, PLASTER, g.n); for (const h of [H(u - .75, T + .2, .8, .75), H(u + .75, T + .2, .8, .75)]) { g.rect('glass', h.u, h.v, h.u + h.w, h.v + h.h, .02, DARK); surround(g, h, WHITE, .07, .04); g.box('paint', h.u + h.w / 2 - .025, h.v, .02, h.u + h.w / 2 + .025, h.v + h.h, .05, WHITE, ''); }
  for (const q of [-1, 1]) { const e = [g.p(u + q * (r + .3), T - .1, .3), g.p(u, T + 1.85, .3), g.p(u, T + 1.85, -4), g.p(u + q * (r + .3), T - .1, -4)]; plane(B, 'roof', e, [0, 1, 0], [1, 1, 1, 0]); }
}
