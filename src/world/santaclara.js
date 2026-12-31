// Convento de Santa Clara: the screen façade by Simón Rodríguez with its three granite drums, the raised forecourt and its stairs, and the long rubble wall on Rúa de Santa Clara.
// From photographs on Wikimedia Commons (2013 to 2026) and street pictures of 2019 and 2024 on Mapillary. Heights were scaled from the photographs against the width of the façade on the map.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { CORNICE, scale } from './baroque.js';
import { arc, ends, grille, H, level, line, on, plane } from './chapels.js';
import { door, random, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, GREEN = lin('#1f4f52'), IRON = lin('#4a3430'), RUBBLE = lin('#a8a08f', .6), STUCCO = lin('#b9b2a2', .4), DARK = [.03, .035, .04, .9], both = [-1, 1];
const ID = 207113, FRONT = [[368.73, -477.06], [365.23, -464.23]], WING = [[360.64, -479.41], [368.73, -477.06]], SOUTH = [[365.23, -464.23], [376.83, -460.58]], LONG = [[389.98, -575.16], [360.64, -479.41]], TOP = 304.9;
// Place in the forecourt: u along the façade from north to south, w away from it
const D = Math.hypot(FRONT[1][0] - FRONT[0][0], FRONT[1][1] - FRONT[0][1]), T = [(FRONT[1][0] - FRONT[0][0]) / D, (FRONT[1][1] - FRONT[0][1]) / D], N = [-T[1], T[0]], AXIS = 5.85;
const at = (u, w) => [FRONT[0][0] + T[0] * u + N[0] * w, FRONT[0][1] + T[1] * u + N[1] * w], place = (x, z) => { const a = x - FRONT[0][0], b = z - FRONT[0][1]; return [a * T[0] + b * T[1], a * N[0] + b * N[1]]; };
// Forecourt: a landing eight steps above the street, and side flights of eight steps up to the level of the door
const WEST = 8.4, EDGE = 5, LAND = 6.6, FOOT = 9.8, IN = [2.9, 8.8], OUT = [.6, 11.1], STEPS = 8, UP = 1.2, DOWN = 1.28;
// Paving between the forecourt and the streets
export const claraPaving = [[-2, LAND], [-2, 15.5], [D + 5, 15.5], [D + 5, -1], [D, 0], [D, WEST], [IN[1], WEST], [IN[1], LAND]].flatMap(p => at(...p));
let sill = 289.3;
const deck = (u, w) => {
  if (u < 0 || u > D || w < 0 || w > FOOT) return null;
  if (w > LAND) return u > IN[0] && u < IN[1] ? sill - UP - DOWN * Math.ceil((w - LAND) / (FOOT - LAND) * STEPS) / STEPS : w < WEST ? sill : null;
  if (w < EDGE || u < OUT[0] || u > OUT[1]) return sill; if (u > IN[0] && u < IN[1]) return sill - UP;
  const t = u < AXIS ? (IN[0] - u) / (IN[0] - OUT[0]) : (u - IN[1]) / (OUT[1] - IN[1]); return sill - UP + UP * Math.ceil(t * STEPS) / STEPS;
};
export function cutClara(W) {
  sill = W.survey(...at(AXIS, FOOT + .3)) + UP + DOWN + .02;
  const near = p => p.some((v, i) => i % 2 === 0 && Math.hypot(v - 362, p[i + 1] + 472) < 4.5); W.roads = W.roads.filter(r => !(r.k === 'steps' && near(r.p))); W.barriers = W.barriers.filter(b => !(b.p.length === 4 && Math.hypot(b.p[0] - FRONT[1][0], b.p[1] - FRONT[1][1]) < .5));
  W.floors.push((x, z) => { if (x < 350 || x > 372 || z < -485 || z > -460) return null; return deck(...place(x, z)); });
  const fence = (u, w, U, V) => { const n = Math.ceil(Math.hypot(U - u, V - w) / .35); for (let i = 0; i <= n; i++) W.disc(...at(u + (U - u) * i / n, w + (V - w) * i / n), .22); };
  fence(IN[0], EDGE, IN[1], EDGE); fence(0, WEST, IN[0], WEST); fence(IN[1], WEST, D, WEST); fence(D, 0, D, WEST); fence(IN[0] - .2, LAND, IN[0] - .2, WEST); fence(IN[1] + .2, LAND, IN[1] + .2, WEST); fence(OUT[0], LAND, IN[0], LAND); fence(IN[1], LAND, OUT[1], LAND);
}
export function planClara(W) {
  const b = W.buildings.find(b => b.id === ID), edges = [FRONT, WING, SOUTH, LONG].map(on), any = s => edges.some(e => e(s)); if (!b) return;
  const s = b.skip, r = b.r[0], n = r.length / 2; b.skip = (...a) => any(...a) || !!s?.(...a); b.flush = i => any({ ax: r[2 * i], az: r[2 * i + 1], bx: r[2 * ((i + 1) % n)], bz: r[2 * ((i + 1) % n) + 1] }); b.look = { m: 'x', up: 'ww', f: 'k', plain: 1 }; b.fit = b.done = 1;
}
// Part of a ring standing on the wall, seen from the front: radii r0 to r1, angles a0 to a1 (0 = to the right, turning up), depths w0 to w1. With r0 = 0 it is a drum.
const bow = (f, u, v, r0, r1, a0, a1, w0, w1, c, n = 14, m = 'trim') => {
  const B = f.B, P = (r, a, w) => f.p(u + Math.cos(a) * r, v + Math.sin(a) * r, w), out = (a, k) => f.t.map((x, i) => (x * Math.cos(a) + (i === 1 ? Math.sin(a) : 0)) * k), back = f.n.map(x => -x);
  for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n, k = (a + b) / 2; for (const [w, d] of [[w1, f.n], [w0, back]]) plane(B, m, r0 ? [P(r0, a, w), P(r0, b, w), P(r1, b, w), P(r1, a, w)] : [P(0, 0, w), P(r1, a, w), P(r1, b, w)], d, c); plane(B, m, [P(r1, a, w0), P(r1, b, w0), P(r1, b, w1), P(r1, a, w1)], out(k, 1), c); if (r0) plane(B, m, [P(r0, a, w0), P(r0, b, w0), P(r0, b, w1), P(r0, a, w1)], out(k, -1), c); }
  if (r0 && a1 - a0 < 6.2) for (const [a, s] of [[a0, -1], [a1, 1]]) plane(B, m, [P(r0, a, w0), P(r1, a, w0), P(r1, a, w1), P(r0, a, w1)], f.t.map((x, i) => (-x * Math.sin(a) + (i === 1 ? Math.cos(a) : 0)) * s), c);
};
const barred = (f, h, c, n = 6) => { grille(f, h, n); surround(f, h, c, .2, .07); f.box('trim', h.u - .3, h.v + h.h * .56, 0, h.u + h.w + .3, h.v + h.h * .56 + .1, .05, c); };
export function clara(B, K, W, c) {
  const M = AXIS, R = random(ID), f = Frame.wall(B, ...FRONT[0], ...FRONT[1], sill), L = D, E = TOP - sill; f.length = L; K.c = c;
  const wins = v => both.map(s => H(M + s * 4.1, v[0], 1.05, v[1])), way = H(M, 0, 2.1, 2.95), blind = H(M, 5.2, 1.35, 2.05), niche = H(M, 8.75, 1.6, 3.2, .8);
  wall(f, 'ashlar', 0, L, -3.2, 4.7, [way], c, { depth: .5 }); wall(f, 'ashlar', 0, L, 4.7, 8.6, [...wins([5.9, 2.35]), blind], c, { depth: .3 }); wall(f, 'ashlar', 0, L, 8.6, E, [...wins([10.3, 2.05]), niche], c, { depth: .6 });
  door(f, way, GREEN, R); for (const h of [...wins([5.9, 2.35]), ...wins([10.3, 2.05])]) barred(f, h, c);
  // Doorway: jambs with ears, a lintel with the inscription, and the stepped slab on which the upper part stands
  for (const s of both) { f.box('trim', M + s * 1.3 - .24, 0, 0, M + s * 1.3 + .24, 3.1, .22, c); f.box('trim', M + s * 1.65 - .3, 2.3, 0, M + s * 1.65 + .3, 3.25, .3, c, ''); f.box('trim', M + s * 1.75 - .16, 1.9, 0, M + s * 1.75 + .16, 2.3, .2, c, ''); f.box('trim', M + s * 1.35 - .5, .75, 0, M + s * 1.35 + .5, 1.3, .14, c, ''); K.ball(f, M + s * .95, 3.42, .22, .17, 9); }
  f.box('trim', M - 1.1, 2.95, 0, M + 1.1, 3.25, .26, c, ''); f.box('plaster', M - .5, 3.35, 0, M + .5, 4.05, .1, lin('#c4bfb3'), '');
  for (const [a, v, V, w] of [[1.9, 4.1, 4.32, .28], [2.35, 4.32, 4.52, .48], [2.8, 4.52, 4.76, .72], [3.35, 4.76, 4.98, .9]]) f.box('trim', M - a, v, 0, M + a, V, w, c, ''); f.mould('trim', scale(CORNICE, .3), 0, L, 4.6, c);
  // Oval shields on square plaques beside the door
  for (const s of both) { f.box('trim', M + s * 4.2 - .62, 2.1, 0, M + s * 4.2 + .62, 3.7, .12, c, ''); const g = f.shift(0, 0, .1); K.ball(g, M + s * 4.2, 2.9, -.12, .5, 14, 1.25); K.ball(g, M + s * 4.2, 2.9, .02, .36, 12, 1.25); for (let i = 0; i < 4; i++) for (const e of both) K.ball(g, M + s * 4.2 + e * .5, 2.35 + i * .36, .02, .1, 6); }
  // Blind window between great scrolls, then strips with hanging blocks up to the broken arch round the niche
  f.rect('ashlar', blind.u, blind.v, blind.u + blind.w, blind.v + blind.h, -.28, K.dark); f.rect('glass', M - .38, 6.45, M + .38, 6.95, -.26, DARK); surround(f, blind, c, .22, .16, false); f.box('trim', M - 1, 7.25, 0, M + 1, 7.5, .3, c, ''); f.box('trim', M - 1.35, 7.5, 0, M + 1.35, 7.72, .36, c, '');
  for (const s of both) {
    K.volute(f, M + s * 1.95, 4.98, .02, .82, -s, .5, 1.7); K.ball(f, M + s * 1.95, 5.8, .3, .24, 9); f.box('trim', M + s * 1.6 - .28, 6.5, 0, M + s * 1.6 + .28, 9.6, .3, c, ''); f.box('trim', M + s * 2.05 - .24, 6.9, 0, M + s * 2.05 + .24, 9.4, .18, c, ''); K.volute(f, M + s * 2.35, 7.15, .02, .42, s, .4, 1.5);
    for (const [v, k] of [[8.1, .42], [8.55, .36], [9, .3]]) f.box('trim', M + s * 1.85 - k, v, 0, M + s * 1.85 + k, v + .3, .5, c, ''); f.box('trim', M + s * 1.95 - .95, 9.55, 0, M + s * 1.95 + .95, 9.8, .7, c, ''); f.box('trim', M + s * 1.95 - .8, 9.38, 0, M + s * 1.95 + .8, 9.55, .55, c, '');
    f.box('trim', M + s * 1.55 - .26, 9.8, 0, M + s * 1.55 + .26, 11.7, .34, c, ''); const a = s > 0 ? [.08, 1.02] : [Math.PI - 1.02, Math.PI - .08]; bow(f, M, 9.8, 2.35, 2.8, ...a, 0, .72, c, 9); bow(f, M, 9.8, 2.12, 2.35, ...a, 0, .5, c, 9); for (let i = 0; i < 3; i++) f.box('trim', M + s * 1.95 - .22 + i * .04, 9.95 + i * .42, 0, M + s * 1.95 + .22 - i * .04, 10.25 + i * .42, .62 - i * .08, c, '');
  }
  surround(f, niche, c, .2, .22, false); arc(K, f, M, 11.15, .95, .1, .09); f.rect('ashlar', niche.u, niche.v, niche.u + niche.w, niche.v + niche.h, -.58, K.dark); f.box('trim', M - 1.1, 8.4, 0, M + 1.1, 8.7, .55, c, ''); f.box('trim', M - .4, 8.7, -.4, M + .4, 9.1, .3, c, ''); K.statue(f, M, 9.1, -.08, 2.2, { staff: 1 }); K.rod(f, [M + .52, 9.2, .22], [M + .5, 11.55, .22], .03, 'iron', 6, GREEN); K.volute(f, M + .42, 11.5, .18, .16, -1, .06, 1.2); K.ball(f, M - .42, 10.75, .24, .13, 8, 1, GREEN);
  f.box('trim', M - .9, 12.15, 0, M + .9, 12.35, .3, c, ''); K.rod(f, [M - .85, 12.6, .22], [M + .85, 12.6, .22], .15, 'trim', 10); for (const s of both) f.box('trim', M + s * .95 - .16, 12.25, 0, M + s * .95 + .16, 12.95, .42, c, '');
  // Entablature breaking forward over the strips, corner pilasters
  f.mould('trim', scale(CORNICE, .32), 0, L, 13.05, c); f.box('ashlar', -.02, 13.35, 0, L + .02, E - .95, .08, c, ''); f.mould('trim', scale(CORNICE, 1.25), 0, L + .75, E - .95, c); for (const s of both) { f.box('trim', M + s * 1.65 - .5, 12.6, 0, M + s * 1.65 + .5, 13.5, .5, c, ''); f.box('trim', M + s * 1.75 - .75, 13.5, 0, M + s * 1.75 + .75, 13.8, .75, c, ''); f.box('trim', M + s * 1.8 - 1, 13.8, 0, M + s * 1.8 + 1, 14.05, 1, c, ''); }
  for (const [u, k, w] of [[.45, .45, .16], [L - .75, .75, .2], [L - .55, .4, .38]]) { f.box('trim', u - k - .08, -3.2, 0, u + k + .08, .4, w + .1, c, ''); f.box('ashlar', u - k, .4, 0, u + k, 12.9, w, c, 'btd'); f.box('trim', u - k - .08, 12.7, 0, u + k + .08, 13.05, w + .1, c, ''); }
  // Crown: coat of arms under a deep hood, with the great drum above and one on each side
  const Y = E - .35, r = 2.75, y = Y - .3; plane(B, 'ashlar', [f.p(M - 5.2, E - .1, -.5), f.p(M + 5.6, E - .1, -.5), f.p(M + r * .7, y + r * .75, -.5), f.p(M - r * .7, y + r * .75, -.5)], f.n, c); plane(B, 'ashlar', [f.p(M - 5.2, E - .1, -.6), f.p(M + 5.6, E - .1, -.6), f.p(M + r * .7, y + r * .75, -.6), f.p(M - r * .7, y + r * .75, -.6)], f.n.map(x => -x), c);
  bow(f, M, y, 0, r, 0, Math.PI, -.7, .05, c, 18, 'ashlar'); bow(f, M, y, r - .1, r + .22, .12, Math.PI - .12, -.7, .75, c, 18); bow(f, M, y, r + .22, r + .42, .3, Math.PI - .3, -.7, .95, c, 16); bow(f, M, y, r - .75, r - .5, .15, Math.PI - .15, 0, .35, c, 16);
  for (const s of both) { f.box('trim', M + s * 1.62 - .28, y + .1, 0, M + s * 1.62 + .28, y + 1.9, .55, c, ''); K.ball(f, M + s * 1.62, y + 1.35, .55, .16, 8); K.ball(f, M + s * 1.62, y + .75, .55, .12, 7, 1.5); K.volute(f, M + s * 1.15, y + 1.55, .1, .3, s, .35, 1.4); K.volute(f, M + s * 1.2, y + .1, .1, .26, s, .3, 1.4); }
  K.ball(f, M, y + 1.05, -.42, .98, 18, 1.2); K.ball(f, M, y + 1.02, .02, .7, 16, 1.25); for (const [a, b] of [[-.42, 1.35], [0, 1.45], [.42, 1.35], [-.3, .72], [.3, .72], [0, .9]]) f.box('carved', M + a - .09, y + b - .17, .5, M + a + .09, y + b + .17, .76, c, ''); for (let i = -2; i < 3; i++) K.ball(f, M + i * .2, y + 2.36, .35, .13, 7); K.ball(f, M, y - .25, .4, .24, 9, .8); for (const s of both) K.volute(f, M + s * .42, y - .5, .2, .2, s, .3, 1.3);
  const Q = y + r + .4; f.box('ashlar', M - .72, Q - .6, -.75, M + .72, Q + 1.25, .75, c, ''); f.box('trim', M - .8, Q + .85, -.8, M + .8, Q + 1, .85, c, ''); bow(f, M, Q + 1.95, 0, .86, 0, Math.PI * 2, -.85, .95, c, 28, 'ashlar');
  for (const s of both) { f.box('ashlar', M + s * 1.55 - .32, Q - 1, -.5, M + s * 1.55 + .32, Q + .75, .5, c, ''); f.box('ashlar', M + s * 2 - .24, Q - 1.2, -.45, M + s * 2 + .24, Q + .2, .4, c, ''); f.box('ashlar', M + s * 3.75 - .62, E - .1, -.6, M + s * 3.75 + .62, E + 1.05, .5, c, ''); f.box('trim', M + s * 3.75 - .72, E - .1, -.7, M + s * 3.75 + .72, E + .15, .6, c, ''); bow(f, M + s * 3.75, E + 1.62, 0, .62, 0, Math.PI * 2, -.62, .62, c, 22, 'ashlar'); }
  // End of the north wing, with two windows one above the other, and the plastered south side
  { const g = Frame.wall(B, ...WING[0], ...WING[1], sill), l = Math.hypot(WING[1][0] - WING[0][0], WING[1][1] - WING[0][1]), hs = [H(4.5, 6, 1.55, 2.4), H(4.5, 10.3, 1.55, 2.1)]; wall(g, 'ashlar', 0, l, -3.2, 9.4, [hs[0]], c, { depth: .35 }); wall(g, 'ashlar', 0, l, 9.4, E, [hs[1]], c, { depth: .35 }); hs.forEach(h => barred(g, h, c, 8)); g.mould('trim', scale(CORNICE, .3), 0, l, 4.6, c); g.mould('trim', scale(CORNICE, .32), 0, l, 13.05, c); g.mould('trim', scale(CORNICE, 1.25), -.75, l, E - .95, c); for (const [u, k, w] of [[.75, .75, .2], [.55, .4, .36], [l - .4, .4, .2]]) { g.box('trim', u - k - .06, -3.2, 0, u + k + .06, .4, w + .1, c, ''); g.box('ashlar', u - k, .4, 0, u + k, 13, w, c, 'btd'); } }
  { const g = Frame.wall(B, ...SOUTH[0], ...SOUTH[1], sill), l = Math.hypot(SOUTH[1][0] - SOUTH[0][0], SOUTH[1][1] - SOUTH[0][1]), h = H(5.2, 10.5, 1.5, 2.4); wall(g, 'plaster', 1.5, l, -3.5, E, [h], STUCCO, { depth: .35 }); wall(g, 'ashlar', 0, 1.5, -3.5, E, [], c, {}); barred(g, h, c, 7); g.box('ashlar', .1, -3.5, 0, 1.5, 13, .2, c, 'btd'); g.mould('trim', scale(CORNICE, 1.25), -.75, 1.7, E - .95, c); g.mould('trim', scale(CORNICE, .5), 1.7, l, E - .45, c); }
  forecourt(B, K, W, c);
}
function forecourt(B, K, W, c) {
  const f = Frame.wall(B, ...FRONT[0], ...FRONT[1], sill), box = (u, w, U, V, v, y, m = 'ashlar') => f.box(m, u, v, w, U, y, V, c, ''), low = -UP - DOWN - 1.2, slab = (u, w, U, V, v) => box(u, w, U, V, v - .2, v, 'slabs');
  slab(0, 0, D, EDGE, 0); slab(0, EDGE, OUT[0], WEST, 0); slab(OUT[1], EDGE, D, WEST, 0); slab(OUT[0], LAND, IN[0], WEST, 0); slab(IN[1], LAND, OUT[1], WEST, 0); slab(IN[0], EDGE, IN[1], LAND, -UP);
  // Retaining walls towards the street, the flights and the open south end
  for (const [u, U] of [[0, IN[0]], [IN[1], D]]) { box(u, WEST - .35, U, WEST, low, -.18); box(u, WEST - .4, U, WEST + .08, -.18, .5); box(u - .02, WEST - .45, U + .02, WEST + .12, .5, .66, 'trim'); }
  box(IN[0] - .4, LAND, IN[0], WEST, low, .5); box(IN[1], LAND, IN[1] + .4, WEST, low, .5); box(D - .3, 0, D + .02, WEST, low, .5); box(D - .36, 0, D + .06, WEST + .1, .5, .66, 'trim'); box(IN[0], EDGE - .3, IN[1], EDGE, -UP - .1, .12); for (const [u, U] of [[OUT[0], IN[0]], [IN[1], OUT[1]]]) { box(u, EDGE - .25, U, EDGE, -UP, 0); box(u, LAND, U, LAND + .25, -UP, .1); }
  for (let i = 0; i < STEPS; i++) { const w = (FOOT - LAND) / STEPS, v = -UP - DOWN * i / STEPS; box(IN[0], LAND + w * i, IN[1], LAND + w * (i + 1) + .03, v - DOWN / STEPS - (i > 5 ? 1 : .25), v - DOWN / STEPS, 'slabs'); const k = (IN[0] - OUT[0]) / STEPS, y = -UP + UP * (i + 1) / STEPS; box(IN[0] - k * (i + 1), EDGE, IN[0] - k * i + .02, LAND, y - .3, y, 'slabs'); box(IN[1] + k * i - .02, EDGE, IN[1] + k * (i + 1), LAND, y - .3, y, 'slabs'); }
  // Five short piers with an iron rail between them
  const P = [0, 1, 2, 3, 4].map(i => IN[0] + .2 + (IN[1] - IN[0] - .4) * i / 4); for (const u of P) { box(u - .2, EDGE - .35, u + .2, EDGE + .05, 0, 1.05); box(u - .28, EDGE - .43, u + .28, EDGE + .13, 1.05, 1.17, 'trim'); box(u - .22, EDGE - .37, u + .22, EDGE + .07, 1.17, 1.4, 'trim'); box(u - .3, EDGE - .45, u + .3, EDGE + .15, 1.4, 1.5, 'trim'); }
  const rail = (a, b) => { for (const h of [.5, .98]) K.rod(f, [a[0], a[1] + h, a[2]], [b[0], b[1] + h, b[2]], .02, 'iron', 5, IRON); for (const p of [a, b]) f.box('iron', p[0] - .02, p[1], p[2] - .02, p[0] + .02, p[1] + 1, p[2] + .02, IRON, ''); };
  for (let i = 1; i < 5; i++) rail([P[i - 1] + .2, .05, EDGE - .15], [P[i] - .2, .05, EDGE - .15]); rail([OUT[0], 0, EDGE - .12], [IN[0], 0, EDGE - .12]); rail([IN[1], 0, EDGE - .12], [OUT[1], 0, EDGE - .12]); rail([IN[1] - .1, -UP - DOWN, FOOT], [IN[1] - .1, -UP, LAND]);
}
// The wall on the street: rubble over a tall foot, two rows of small windows under stone hoods and one of large ones with ashlar frames
export function claraWall(B, K, W, c) {
  const y = level(W, LONG), f = Frame.wall(B, ...LONG[0], ...LONG[1], y), L = Math.hypot(LONG[1][0] - LONG[0][0], LONG[1][1] - LONG[0][1]), E = TOP - y, S = L - 5.5, row = (n, off, v, w, h) => line(n - 1, t => H(off + (S - 2 * off) * t, v, w, h)); K.c = c;
  const top = row(13, 3.5, E - 2.35, 1.25, .8), mid = row(13, 3.5, E - 5.4, 1.25, .85), low = row(8, 7.5, E - 9.6, 1.15, 2.1);
  wall(f, 'rubble', 0, S, -1.5, E - 6.2, low, RUBBLE, { depth: .5 }); wall(f, 'rubble', 0, S, E - 6.2, E - 3.2, mid, RUBBLE, { depth: .4 }); wall(f, 'rubble', 0, S, E - 3.2, E, top, RUBBLE, { depth: .4 }); wall(f, 'ashlar', S, L, -1.5, E, [], c, {});
  for (const h of [...top, ...mid]) { grille(f, h, 5); f.box('trim', h.u - .35, h.v + h.h + .12, 0, h.u + h.w + .35, h.v + h.h + .3, .3, c, ''); } for (const h of low) { grille(f, h, 5); f.box('ashlar', h.u - .45, h.v - .3, 0, h.u, h.v + h.h + .35, .04, c); f.box('ashlar', h.u + h.w, h.v - .3, 0, h.u + h.w + .45, h.v + h.h + .35, .04, c); f.box('ashlar', h.u, h.v + h.h, 0, h.u + h.w, h.v + h.h + .35, .04, c); f.box('trim', h.u - .4, h.v - .15, 0, h.u + h.w + .4, h.v, .14, c, ''); }
  f.box('trim', S, 5.2, 0, L + .02, 5.45, .14, c, ''); f.box('ashlar', L - 1.5, -1.5, 0, L, E - 2.5, .2, c, 'btd'); f.mould('trim', scale(CORNICE, .32), S, L + .1, E - 2.55, c); f.mould('trim', scale(CORNICE, 1.25), S, L + .75, E - .95, c); f.mould('trim', scale(CORNICE, .5), 0, S, E - .42, c); ends(f, 'rubble', L, -1.5, 0, .1, RUBBLE);
}
