// Fronts of the Igrexa do Carme (Rúa de Santa Clara), the Capela da Pastoriza (Basquiños), and in Belvís the Capela do Portal, the chapel of Santo Antoniño and the old school.
// The Carme and the Portal follow photographs, with heights from the 1997 street elevation for the Carme; the other three follow the 1997 elevations (sheets 8.70 and 8.20).
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { CORNICE, scale } from './baroque.js';
import { door, random, sash, surround, wall } from './houses.js';
import { bell } from './parishes.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, GREEN = lin('#16343a'), LEAF = lin('#173a2c'), WOOD = lin('#4a3829'), WHITE = lin('#e2dfd6'), FRAME = lin('#e6e3da'), IRON = lin('#1c1d1f'), DARK = [.03, .035, .04, .9];
const CARME = 130069135, CONVENT = 4819916, WING = 401315401, PASTORIZA = 130069155, PORTAL = 1550030058, ANTON = 96960099, SCHOOL = 97262892, both = [-1, 1];
const EDGE = { carme: [[335.12, -510.27], [338.66, -532.27]], past: [[643.12, -789.45], [633.55, -788.07]], portal: [[668.49, 230.28], [661.1, 229.24]], anton: [[669.88, 99.47], [670.22, 92.44]], school: [[671.09, 74.47], [672.02, 53.94]] };
// Low walls between the Carme's forecourt and the street
const LOW = [[[345.94, -510.42], [349.13, -517.99]], [[350.31, -520.8], [355.14, -532.29]]];
const level = (W, [a, b]) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); let m = 1e9; for (let i = 0; i <= 8; i++) m = Math.min(m, W.ground(a[0] + (b[0] - a[0]) * i / 8 - (b[1] - a[1]) / l * 1.2, a[1] + (b[1] - a[1]) * i / 8 + (b[0] - a[0]) / l * 1.2)); return m; };
// Walls lying on the line of a front are replaced by the model
const on = ([a, b]) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], near = (x, z) => { const u = (x - a[0]) * t[0] + (z - a[1]) * t[1]; return Math.abs((x - a[0]) * t[1] - (z - a[1]) * t[0]) < .7 && u > -.6 && u < l + .6; }; return s => near(s.ax, s.az) && near(s.bx, s.bz); };
const flatter = (b, top) => { if (!b.roof) return; const v = b.roof.v; let m = 0; for (let i = 2; i < v.length; i += 3) m = Math.max(m, v[i]); m *= .44; if (m > top) for (let i = 2; i < v.length; i += 3) v[i] *= top / m; };
// Paved forecourts, and one 'tree' of the height survey that is the attic of the Carme church; runs before the ground is made
export function forecourts(W) {
  for (const r of [[335.1, -510.3, 338.7, -532.3, 355, -532.3, 346, -510.4], [661.1, 229.2, 668.5, 230.3, 669.3, 224, 661.9, 223]]) W.areas.push({ k: 'square', s: 'paving_stones', n: '', r: [r], a: 100 });
  W.trees = W.trees.filter(t => Math.hypot(t[0] - 337, t[1] + 520) > 3); for (const [a, b] of LOW) for (let i = 0; i <= 30; i++) W.disc(a[0] + (b[0] - a[0]) * i / 30, a[1] + (b[1] - a[1]) * i / 30, .3);
}
export function planChapels(W) {
  const set = (b, e, eave, rise) => { b.h = level(W, e) + eave - b.y; b.skip = on(e); const r = b.r[0], n = r.length / 2, near = b.skip; b.flush = i => near({ ax: r[2 * i], az: r[2 * i + 1], bx: r[2 * ((i + 1) % n)], bz: r[2 * ((i + 1) % n) + 1] }); b.fit = b.done = 1; flatter(b, rise); };
  for (const b of W.buildings) {
    if (b.id === CARME) set(b, EDGE.carme, 11.2, 4.2);
    if (b.id === CONVENT || b.id === WING) { b.h = level(W, EDGE.carme) + 8 - b.y; b.k = 'old'; b.look = { m: 'p#e2dfd6', up: 'w', f: 'g', plain: 1, even: 1, bays: b.id === WING ? 7 : 0 }; b.fit = 1; flatter(b, 3); }
    if (b.id === PASTORIZA) set(b, EDGE.past, 11.2, 1.8);
    if (b.id === PORTAL) set(b, EDGE.portal, 5.6, 1.9);
    if (b.id === ANTON) set(b, EDGE.anton, 5.3, 1.6);
    if (b.id === SCHOOL) { set(b, EDGE.school, 5.7, 2.1); b.look = { m: 'p#e2dfd6', up: 'w', f: 'w', plain: 1, even: 1 }; }
  }
}
const H = (u, v, w, h, arch) => ({ u: u - w / 2, v, w, h, arch });
const plane = (B, m, pts, n, c) => { const [a, b, d] = pts, u = b.map((x, i) => x - a[i]), v = d.map((x, i) => x - a[i]), k = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], q = k[0] * n[0] + k[1] * n[1] + k[2] * n[2] < 0 ? pts.slice().reverse() : pts, o = q[0]; B.poly(m, q, q.map(p => [Math.hypot(p[0] - o[0], p[2] - o[2]), p[1] - o[1]]), c); };
const back = f => f.n.map(x => -x);
// Stone coping along a line of points running left to right, `h` thick, from depth w0 to w1
const coping = (f, P, w0, w1, h, c) => { for (let i = 1; i < P.length; i++) { const [a, b] = [P[i - 1], P[i]], du = b[0] - a[0], dv = b[1] - a[1], l = Math.hypot(du, dv), n = f.t.map((x, k) => -x * dv / l + (k === 1 ? du / l : 0)), up = ([x, y]) => [x - dv / l * h, y + du / l * h], q = [a, b, up(b), up(a)]; plane(f.B, 'trim', q.map(p => f.p(...p, w1)), f.n, c); plane(f.B, 'trim', q.map(p => f.p(...p, w0)), back(f), c); plane(f.B, 'trim', [f.p(...q[3], w0), f.p(...q[2], w0), f.p(...q[2], w1), f.p(...q[3], w1)], n, c); plane(f.B, 'trim', [f.p(...a, w0), f.p(...b, w0), f.p(...b, w1), f.p(...a, w1)], n.map(x => -x), c); } };
// Wall between a level line and the points above it, front and back
const under = (f, m, P, v0, w0, w1, c) => { for (let i = 1; i < P.length; i++) { const [a, b] = [P[i - 1], P[i]], q = [[a[0], v0], [b[0], v0], b, a]; f.B.poly(m, q.map(p => f.p(...p, w1)), q, c, f.n); plane(f.B, m, q.map(p => f.p(...p, w0)), back(f), c); } };
const line = (n, g) => Array.from({ length: n + 1 }, (_, i) => g(i / n));
const oval = (K, f, u, v, a, b, k = .07, bars = 1) => { const N = 28, C = i => [Math.cos(i / N * 2 * Math.PI), Math.sin(i / N * 2 * Math.PI)]; for (let i = 0; i < N; i++) { const [x, y] = C(i), [p, q] = C(i + 1); f.B.poly('glass', [f.p(u, v, .02), f.p(u + x * a, v + y * b, .02), f.p(u + p * a, v + q * b, .02)], [[0, 0], [x, y], [p, q]], DARK, f.n); K.rod(f, [u + x * (a + k), v + y * (b + k), .03], [u + p * (a + k), v + q * (b + k), .03], k, 'trim', 6); } if (bars) for (const s of [-.45, 0, .45]) { const y = Math.sqrt(1 - s * s); f.box('iron', u + s * a - .012, v - y * b, .03, u + s * a + .012, v + y * b, .055, IRON); f.box('iron', u - y * a, v + s * b - .012, .03, u + y * a, v + s * b + .012, .055, IRON); } };
const arc = (K, f, u, v, r, w, k, n = 18) => { const p = i => [u - Math.cos(Math.PI * i / n) * r, v + Math.sin(Math.PI * i / n) * r, w]; for (let i = 0; i < n; i++) K.rod(f, p(i), p(i + 1), k, 'trim', 7); };
const cross = (f, u, v, w, h, c) => { f.box('trim', u - .24, v, w - .24, u + .24, v + .3, w + .24, c, ''); f.box('trim', u - .08, v + .3, w - .08, u + .08, v + h, w + .08, c, ''); f.box('trim', u - h * .27, v + h * .66, w - .075, u + h * .27, v + h * .66 + .16, w + .075, c, ''); };
const grille = (f, h, n) => { f.rect('glass', h.u, h.v, h.u + h.w, h.v + h.h, -.2, DARK); for (let i = 1; i < n; i++) f.box('iron', h.u + h.w * i / n - .013, h.v, -.1, h.u + h.w * i / n + .013, h.v + h.h, -.07, IRON); const m = Math.round(n * h.h / h.w); for (let i = 1; i < m; i++) f.box('iron', h.u, h.v + h.h * i / m - .013, -.1, h.u + h.w, h.v + h.h * i / m + .013, -.07, IRON); };
const ends = (f, m, L, v0, v1, d, c) => { for (const [u, n] of [[0, f.t.map(x => -x)], [L, f.t]]) plane(f.B, m, [f.p(u, v0, 0), f.p(u, v1, 0), f.p(u, v1, -d), f.p(u, v0, -d)], n, c); };
const start = (B, W, e, out = .06) => { const g = Frame.wall(B, ...e[0], ...e[1], level(W, e)), f = g.shift(0, 0, out); f.length = g.length; return f; };

// Igrexa do Carme: four giant pilasters, a porch of three arches closed by iron gates, and an attic with concave sides, a statue of the Virgin and a pediment
export function carme(B, K, W, c) {
  const f = start(B, W, EDGE.carme), L = f.length, M = L / 2, R = random(CARME), T = 11.4, A = 17.1, U = 5.75, arches = [H(M - 2.8, .1, 1.45, 3.3, .72), H(M, .1, 2.35, 3.85, 1.17), H(M + 2.8, .1, 1.45, 3.3, .72)], doors = both.map(e => H(M + e * 7.6, .1, 1.7, 2.8)), wins = [H(M - 7.6, 6.8, .9, .65), H(M - 2.65, 6.55, 1, 1.15), H(M + 2.65, 6.55, 1, 1.15), H(M + 7.6, 6.2, .95, 1.4)];
  wall(f, 'ashlar', 0, L, -1.5, 5, [...arches, ...doors], c, { depth: .5 }); wall(f, 'ashlar', 0, L, 5, T, wins, c, { depth: .35 }); ends(f, 'ashlar', L, -1.5, T, 1, c);
  for (const h of doors) { door(f, h, GREEN, R); surround(f, h, c, .2, .05, false); } for (const h of wins) { grille(f, h, 5); surround(f, h, c, .17, .04); }
  for (const h of arches) { const g = h.v + h.h - h.arch, m = h.u + h.w / 2, r = h.w / 2; f.rect('glass', h.u, h.v, h.u + h.w, h.v + h.h, -.45, DARK); f.box('paint', h.u, h.v, -.4, h.u + h.w, h.v + .95, -.33, GREEN); for (const v of [h.v + .95, g - .04]) f.box('paint', h.u, v, -.4, h.u + h.w, v + .1, -.27, GREEN); const n = Math.round(h.w / .17); for (let i = 0; i <= n; i++) { const u = h.u + h.w * i / n, k = i % (n >> 1) ? .018 : .05; f.box('paint', Math.max(h.u, u - k), h.v, -.36, Math.min(h.u + h.w, u + k), g, -.29, GREEN); } for (let i = 1; i < 12; i++) { const a = Math.PI * i / 12, d = q => [m + Math.cos(a) * r * q, g + Math.sin(a) * (h.arch) * q, -.32]; K.rod(f, d(.25), d(.98), .02, 'iron', 5); } arc(K, f, m, g, r + .1, .02, .09); }
  for (const u of [M - 4, M - 1.62, M + 1.62, M + 4]) f.box('trim', u - .42, 2.55, 0, u + .42, 2.72, .07, c);
  for (const e of both) oval(K, f, M + e * 7.6, 4.15, .46, .31); f.box('carved', M - .75, 5.75, 0, M + .75, 7.35, .06, c); K.ball(f, M, 6.55, -.18, .55, 14, 1.25); K.ball(f, M, 6.55, .12, .3, 10, 1.3); for (let i = -2; i < 3; i++) K.ball(f, M + i * .26, 7.62 + (i % 2 ? 0 : .08), .1, .13, 7); f.box('trim', M - .68, 7.4, 0, M + .68, 7.56, .18, c);
  // Pilasters with panelled shafts, the entablature breaking forward over each
  const P = [.8, 6.55, L - 6.55, L - .8]; for (const u of P) { f.box('trim', u - .86, -1.5, 0, u + .86, .7, .42, c); f.box('trim', u - .8, .7, 0, u + .8, .95, .36, c); f.box('ashlar', u - .7, .95, 0, u + .7, 7.7, .24, c, 'btd'); f.box('trim', u - .78, 7.5, 0, u + .78, 7.62, .31, c); f.box('trim', u - .8, 7.95, 0, u + .8, 8.25, .36, c); f.box('ashlar', u - .72, 8.25, 0, u + .72, 9.35, .28, c, 'btd'); f.box('trim', u - .92, 9.35, 0, u + .92, 10.05, .62, c); }
  f.mould('trim', scale(CORNICE, .28), 0, L, 8.05, c); f.mould('trim', scale(CORNICE, .95), -.2, L + .2, 9.3, c); f.box('trim', -.2, 10.08, -1, L + .2, 10.18, .55, c, ''); plane(B, 'ashlar', [f.p(0, 8, -1), f.p(L, 8, -1), f.p(L, T, -1), f.p(0, T, -1)], back(f), c); coping(f, [[0, T], [U - .1, T]], -1, .08, .12, c); coping(f, [[L - U + .1, T], [L, T]], -1, .08, .12, c);
  // Attic
  const niche = H(M, 11.75, 1.8, 3.35, .9); wall(f, 'ashlar', U, L - U, T, A - .4, [niche], c, { depth: .75 }); f.rect('ashlar', niche.u, niche.v, niche.u + niche.w, niche.v + niche.h, -.74, K.dark); arc(K, f, M, 14.2, 1.02, .03, .1); f.box('trim', M - .95, 11.5, -.7, M + .95, 11.78, .22, c); K.statue(f, M, 11.8, -.2, 2.75); K.ball(f, M + .3, 13.75, .15, .2, 8, 1.3);
  const curve = line(12, t => [1.25 + (U - 1.25) * t, T + .15 + 4 * (1 - Math.sqrt(Math.max(0, 1 - t * t)))]), right = curve.map(([u, v]) => [L - u, v]).reverse(); for (const q of [curve, right]) { under(f, 'ashlar', q, T, -.8, 0, c); coping(f, q, -.86, .14, .2, c); }
  for (const u of [U + .5, L - U - .5]) f.box('ashlar', u - .55, T, 0, u + .55, A - .35, .14, c, 'btd'); plane(B, 'ashlar', [f.p(U, T, -.9), f.p(L - U, T, -.9), f.p(L - U, A, -.9), f.p(U, A, -.9)], back(f), c); ends(f.shift(U, 0, 0), 'ashlar', L - 2 * U, T + 3.5, A, .9, c);
  f.mould('trim', scale(CORNICE, .75), U - .1, L - U + .1, A - .6, c); f.box('trim', U - .5, A, -1.1, L - U + .5, A + .1, .5, c, ''); const top = 19.6; for (const w of [0, -.9]) plane(B, 'ashlar', [f.p(U, A + .1, w), f.p(L - U, A + .1, w), f.p(M, top, w)], w ? back(f) : f.n, c); coping(f, [[U - .55, A + .02], [M, top]], -1.1, .5, .26, c); coping(f, [[M, top], [L - U + .55, A + .02]], -1.1, .5, .26, c); oval(K, f, M, 18, .43, .3, .08, 0);
  cross(f, M, top + .2, -.3, 1.95, c); for (const e of both) { K.pinnacle(f, M + e * (M - U - .75), A + .55, -.3, 2, .3); K.pinnacle(f, M + e * (M - .55), T + .1, -.3, 1.9, .34); }
  for (const [a, b] of LOW) for (let i = 0; i < 6; i++) { const p = [i, i + 1].map(k => [a[0] + (b[0] - a[0]) * k / 6, a[1] + (b[1] - a[1]) * k / 6]), y = Math.min(...p.map(q => W.ground(...q))), g = Frame.wall(B, ...p[0], ...p[1], y), l = g.length; g.box('ashlar', 0, -.6, -.24, l, .75, .24, c, 'b'); g.box('trim', -.01, .75, -.27, l + .01, .92, .27, c, ''); }
}

// Capela da Pastoriza: two pairs of giant half columns, triglyph frieze, pediment, and a belfry of two arches under a small dome
export function pastoriza(B, K, W, c) {
  const f = start(B, W, EDGE.past), L = f.length, M = L / 2, R = random(PASTORIZA), gate = H(M, .9, 1.8, 3.85), win = H(M, 7.3, 2.4, 1.8), E = 11.5, S = 1.15;
  wall(f, 'ashlar', 0, L, -1.5, E, [gate, win], c, { depth: .4 }); ends(f, 'ashlar', L, -1.5, E, .8, c); door(f, gate, WOOD, R); surround(f, gate, c, .32, .08, false); grille(f, win, 9); surround(f, win, c, .24, .07);
  f.box('trim', M - 1.55, 5.5, 0, M + 1.55, 5.7, .42, c, ''); f.box('trim', M - 1.3, 5.2, 0, M + 1.3, 5.5, .2, c); const cap = line(8, t => [M - 1.2 + 2.4 * t, 5.7 + .55 * Math.sin(Math.PI * t) ** .6]); under(f, 'trim', cap, 5.7, 0, .2, c);
  for (const e of both) { const m = M + e * 3.25; f.box('ashlar', m - 1.45, -1.5, 0, m + 1.45, S, .85, c); f.box('trim', m - 1.5, S - .12, 0, m + 1.5, S, .92, c, ''); for (const s of both) K.column(f, m + s * .74, S, 9.95, .2, .5, { fluted: false }); }
  f.box('trim', -.05, 9.95, -.1, L + .05, 10.4, .72, c, ''); f.box('ashlar', 0, 10.4, 0, L, 11.05, .62, c, ''); for (let i = 0; i < 9; i++) { const u = .35 + (L - .7) * i / 8; f.box('trim', u - .2, 10.4, .6, u + .2, 11, .7, c); for (const s of [-.1, 0, .1]) f.box('trim', u + s - .025, 10.45, .68, u + s + .025, 10.95, .74, c); }
  f.box('trim', -.25, 11.05, -.3, L + .25, 11.25, .95, c, ''); f.box('trim', -.42, 11.25, -.3, L + .42, E, 1.12, c, ''); const P = 13.15; for (const [w, n] of [[.6, f.n], [-1, back(f)]]) plane(B, 'ashlar', [f.p(-.2, E, w), f.p(L + .2, E, w), f.p(M, P, w)], n, c); coping(f, [[-.45, E - .05], [M, P]], -4, 1.12, .24, c); coping(f, [[M, P], [L + .45, E - .05]], -4, 1.12, .24, c);
  for (const e of both) { const u = M + e * (M - .75); f.box('trim', u - .3, E, -.1, u + .3, E + .7, .5, c, ''); K.pinnacle(f, u, E + .7, .2, 1.3, .22); }
  // Belfry
  const g = f.shift(M - 1.3, 0, .3), D = 1.05, b = both.map(e => H(1.3 + e * .6, 14, .78, 2, .39)); g.box('ashlar', -.05, 12, -D - .05, 2.65, 13.6, .05, c, ''); g.box('trim', -.12, 13.6, -D - .12, 2.72, 13.75, .12, c, ''); wall(g, 'ashlar', 0, 2.6, 13.75, 16.35, b, c, { depth: D }); const q = g.shift(2.6, 0, -D).turn(Math.PI); wall(q, 'ashlar', 0, 2.6, 13.75, 16.35, b, c, { depth: .01 }); ends(g, 'ashlar', 2.6, 13.75, 16.35, D, c); for (const h of b) { arc(K, g, h.u + .39, 15.61, .45, .02, .06, 12); bell(K, g, h.u + .39, 14.65, -D / 2, .27); }
  g.box('trim', -.16, 16.35, -D - .16, 2.76, 16.55, .16, c, ''); g.lathe('ashlar', [[.95, 0], [.93, .25], [.76, .55], [.42, .76], [.12, .86], [.1, 1.1], [.2, 1.2], [.1, 1.35], [0, 1.4]], 1.3, 16.55, -D / 2, 18, c); K.cross(g, 1.3, 17.85, -D / 2, .95, IRON);
  for (let i = 0; i < 5; i++) f.box('trim', M - 1.78 - (4 - i) * .02, -1, 0, M + 1.78 + (4 - i) * .02, .18 * (i + 1), .5 + (4 - i) * .33, c, '');
}

// Capela do Portal, at the convent of Belvís: door between fluted pilasters, oval window, and a bell gable in two storeys rising from curved shoulders
export function portal(B, K, W, c) {
  const f = start(B, W, EDGE.portal), L = f.length, M = L / 2, R = random(PORTAL), gate = H(M, .08, 1.5, 2.5), box = H(1.1, 1, .75, .5), E = 5.75, a = M - 1.5, b = M + 1.5, G = 7.5;
  wall(f, 'ashlar', 0, L, -1.5, E, [gate, box], c, { depth: .4 }); ends(f, 'ashlar', L, -1.5, E, .9, c); door(f, gate, LEAF, R); grille(f, box, 6); surround(f, gate, c, .16, .06, false);
  for (const e of both) { const u = M + e * 1.18; f.box('trim', u - .24, -1, 0, u + .24, .28, .2, c); f.box('trim', u - .2, .28, 0, u + .2, 2.85, .11, c, 'btd'); for (let i = 0; i < 4; i++) f.box('trim', u - .16 + i * .09, .4, .1, u - .11 + i * .09, 2.7, .15, c, 'btd'); f.box('trim', u - .26, 2.85, 0, u + .26, 3.02, .2, c); K.pinnacle(f, u, 3.42, .12, .95, .12); }
  f.box('trim', M - 1.42, 3.02, 0, M + 1.42, 3.2, .16, c); f.box('trim', M - 1.55, 3.3, 0, M + 1.55, 3.42, .3, c, ''); f.box('trim', M - 1.45, 3.2, 0, M + 1.45, 3.3, .22, c, ''); plane(B, 'ashlar', [f.p(M - 1.4, 3.42, .1), f.p(M + 1.4, 3.42, .1), f.p(M, 4.35, .1)], f.n, c); coping(f, [[M - 1.6, 3.4], [M, 4.38]], 0, .28, .12, c); coping(f, [[M, 4.38], [M + 1.6, 3.4]], 0, .28, .12, c); K.ball(f, M, 3.8, .06, .2, 10, 1.3); K.ball(f, M, 4.1, .1, .09, 6);
  oval(K, f, M, 5.25, .36, .58, .08);
  // Shoulders, central shaft, and the platform with its rail
  const curve = line(12, t => [.0 + a * t, E + 1.05 * (t < .45 ? .12 * t / .45 : .12 + .88 * Math.sin((t - .45) / .55 * Math.PI / 2) ** 1.5)]), right = curve.map(([u, v]) => [L - u, v]).reverse(); for (const q of [curve, right]) { under(f, 'ashlar', q, E, -.8, 0, c); coping(f, q, -.9, .22, .17, c); } for (const u of [.28, L - .28]) K.pinnacle(f, u, E + .15, -.3, 1.45, .2);
  f.rect('ashlar', a, E, b, G, .03, c); const s = f.shift(a, 0, .03); s.length = 3; ends(s, 'ashlar', 3, E, G, .95, c); plane(B, 'ashlar', [f.p(a, E, -.92), f.p(b, E, -.92), f.p(b, G, -.92), f.p(a, G, -.92)], back(f), c);
  for (const [v, w] of [[G - .22, .16], [G - .08, .34], [G + .06, .5]]) s.box('trim', -w, v, -.95 - w, 3 + w, v + .16, w, c, ''); const post = (u, w) => s.box('iron', u - .014, G + .2, w - .014, u + .014, G + 1.05, w + .014, IRON, ''); for (const v of [G + .6, G + 1.05]) { for (const w of [.42, -1.37]) s.box('iron', -.42, v, w - .014, 3.42, v + .028, w + .014, IRON, ''); for (const u of [-.42, 3.42]) s.box('iron', u - .014, v, -1.37, u + .014, v + .028, .42, IRON, ''); } for (let i = 0; i <= 5; i++) { post(-.42 + 3.84 * i / 5, .42); post(-.42 + 3.84 * i / 5, -1.37); } for (const u of [-.42, 3.42]) post(u, -.47);
  const stage = (w, v0, v1, holes) => { const g = f.shift(M - w / 2, 0, -.08), D = .75, back = g.shift(w, 0, -D).turn(Math.PI); g.length = w; wall(g, 'ashlar', 0, w, v0, v1, holes, c, { depth: D }); wall(back, 'ashlar', 0, w, v0, v1, holes, c, { depth: .01 }); ends(g, 'ashlar', w, v0, v1, D, c); for (const [k, x] of [[0, .1], [.12, .22]]) g.box('trim', -x, v1 + k, -D - x, w + x, v1 + k + .13, x, c, ''); for (const h of holes) { const m = h.u + h.w / 2, spring = h.v + h.h - h.arch; arc(K, g, m, spring, h.w / 2 + .09, .02, .07, 14); for (const e of both) g.box('trim', m + e * (h.w / 2 + .14) - .15, spring - .14, 0, m + e * (h.w / 2 + .14) + .15, spring, .1, c); bell(K, g, m, h.v + h.h * .42, -D / 2, h.w * .4); } for (const u of [.12, w - .12]) g.box('trim', u - .12, v0, 0, u + .12, v1, .06, c, 'btd'); return g; };
  stage(2.75, G + .2, 9.85, both.map(e => H(1.375 + e * .52, G + .3, .66, 1.85, .33))); const t = stage(1.85, 10.1, 11.85, [H(.925, 10.15, .62, 1.45, .31)]); for (const e of both) { K.pinnacle(f, M + e * 1.25, 10.1, -.45, .8, .13); K.pinnacle(f, M + e * .85, 12.1, -.45, .6, .1); }
  const crest = line(12, k => [.35 + 1.15 * k, 12.1 + .75 * Math.sin(Math.PI * k) ** .7]); under(t, 'ashlar', crest, 12.1, -.6, -.12, c); coping(t, crest, -.66, -.06, .1, c); K.pinnacle(t, .925, 12.85, -.36, .75, .14);
}

// Santo Antoniño: corner pilasters, a round window under a curved gable, and a small bell gable
export function antonino(B, K, W, c) {
  const f = start(B, W, EDGE.anton), L = f.length, M = L / 2, R = random(ANTON), gate = H(M, .08, 1.4, 2.85), E = 5.45; wall(f, 'plaster', 0, L, -1.5, E, [gate], WHITE, { depth: .35 }); ends(f, 'plaster', L, -1.5, E, .5, WHITE); door(f, gate, WOOD, R); surround(f, gate, c, .22, .07, false); f.box('trim', M - 1.05, 3.2, 0, M + 1.05, 3.36, .26, c, '');
  for (const [u0, u1] of [[0, gate.u - .22], [gate.u + gate.w + .22, L]]) f.box('trim', u0, -1.5, 0, u1, 1, .07, c); for (const u of [.32, L - .32]) { f.box('trim', u - .38, 1, 0, u + .38, 1.2, .2, c); f.box('trim', u - .3, 1.2, 0, u + .3, 5.05, .13, c, 'btd'); f.box('trim', u - .38, 5.05, 0, u + .38, 5.25, .2, c); }
  oval(K, f, M, 4.75, .55, .55, .11); f.box('iron', M - .015, 3.5, .1, M + .015, 4, .13, IRON, ''); f.box('iron', M - .1, 3.62, .06, M + .1, 3.9, .26, IRON, '');
  const P = line(20, t => { const k = Math.abs(t * 2 - 1); return [L * t, E + 1.6 * (k > .2 ? .5 + .5 * Math.cos(Math.PI * (k - .2) / .8) : 1)]; }); under(f, 'plaster', P, E, -.5, 0, WHITE); coping(f, [[-.22, E], ...P, [L + .22, E]], -.6, .24, .16, c); for (const u of [.3, L - .3]) K.pinnacle(f, u, E + .16, -.15, .95, .15);
  const w = 1.15, g = f.shift(M - w / 2, 0, .05), D = .6, h = H(w / 2, 7.4, .55, 1.05, .27), q = g.shift(w, 0, -D).turn(Math.PI); wall(g, 'ashlar', 0, w, 7, 8.7, [h], c, { depth: D }); wall(q, 'ashlar', 0, w, 7, 8.7, [h], c, { depth: .01 }); ends(g, 'ashlar', w, 7, 8.7, D, c); bell(K, g, w / 2, 7.75, -D / 2, .2); g.box('trim', -.16, 8.7, -D - .16, w + .16, 8.88, .16, c, ''); g.lathe('trim', [[.5, 0], [.36, .2], [.26, .5], [.12, .8], [0, .86]], w / 2, 8.88, -D / 2, 4, c); K.cross(g, w / 2, 9.65, -D / 2, .6, IRON);
}

// Old school of Belvís: raised main floor reached by a double flight of steps
export function school(B, K, W, c) {
  const f = start(B, W, EDGE.school), L = f.length, M = L / 2, R = random(SCHOOL), gate = H(M, 1.05, 1.25, 2.75), up = [-8.15, -4.9, 4.9, 8.15].map(d => H(M + d, 3.3, 1.3, 1.75)), low = [-8.15, -4.9, 4.9, 8.15].map(d => H(M + d, 1.3, .95, .85));
  wall(f, 'plaster', 0, L, -1.5, 5.7, [gate, ...up, ...low], WHITE, { depth: .3 }); f.box('trim', 0, -1.5, 0, L, .35, .05, c); for (const u of [.3, L - .3]) f.box('trim', u - .3, .35, 0, u + .3, 5.6, .05, c, 'btd'); for (const h of up) { sash(f, h, FRAME, R, { rows: 3 }); surround(f, h, c, .17, .045); } for (const h of low) { grille(f, h, 5); surround(f, h, c, .15, .04); }
  door(f, gate, WOOD, R); surround(f, gate, c, .3, .1, false); f.box('trim', M - 1.05, 4.1, 0, M + 1.05, 4.3, .3, c, ''); oval(K, f, M, 5, .22, .24, .07, 0);
  // Steps
  const N = 6, D = 1.35, a = 1.3, b = 2.8; f.box('trim', M - a, -1, 0, M + a, 1.03, D, c, ''); for (const e of both) { for (let i = 1; i < N; i++) { const u = a + (b - a) * i / N, q = [M + e * (u - (b - a) / N), M + e * u].sort((x, y) => x - y); f.box('trim', q[0], -1, 0, q[1], 1.03 * (1 - i / N), D, c, ''); } for (const v of [.5, .95]) K.rod(f, [M + e * a, 1.03 + v, D - .06], [M + e * b, v, D - .06], .02, 'iron', 6); for (let i = 0; i <= 6; i++) { const k = i / 6, u = M + e * (a + (b - a) * k), v = 1.03 * (1 - k); K.rod(f, [u, v - .1, D - .06], [u, v + .95, D - .06], .013, 'iron', 5); } }
  for (const v of [.5, .95]) K.rod(f, [M - a, 1.03 + v, D - .06], [M + a, 1.03 + v, D - .06], .02, 'iron', 6); for (let i = 1; i < 9; i++) K.rod(f, [M - a + 2 * a * i / 9, 1.03, D - .06], [M - a + 2 * a * i / 9, 1.98, D - .06], .013, 'iron', 5);
}
