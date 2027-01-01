// Rear of the Facultade de Medicina towards Rúa das Carretas and the Costa de San Francisco: the west wing with its bay window and round end, the amphitheatre with its curved wall,
// the courts between them, the tall retaining walls with iron railings and the raised ground behind them.
// West side, round end and walls from street pictures of 2017 to 2024 on Mapillary; the sides towards the courts are not visible from the street and repeat the order of the west side.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { CORNICE, scale } from './baroque.js';
import { random, sash, surround, wall } from './houses.js';
import { dentils } from './faculty.js';
import { garlands, gable, shell, strip } from './medicine.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, RED = lin('#8e2226'), IRON = lin('#24282a'), both = [-1, 1], mix = (a, b, t) => a + (b - a) * t, clamp = t => Math.max(0, Math.min(1, t)), smooth = t => (t = clamp(t), t * t * (3 - 2 * t));
const ID = 178564566, GARDEN_HOUSE = 504637345, TOP = 14.6, PARAPET = 16.2;
// Corners in the order of the map outline
const WEST = [[-69.5, -161.5], [-81.7, -196.3]], ROUND = [[-81.7, -196.3], [-77.5, -200.5], [-72.6, -201.9], [-69.6, -202], [-67.3, -201.8]], COURT = [[-67.3, -201.8], [-59.1, -177.4], [-43.3, -179], [-44, -187.3], [-45.9, -187.1], [-50.4, -201.9]], HALL = [[-50.4, -201.9], [-43.4, -203.8], [-37.4, -204.6], [-32.3, -204.8], [-27, -204.5], [-24.8, -204.2]], EASTCOURT = [[-24.8, -204.2], [-26.6, -188.7], [-28.3, -188.7], [-27.9, -180.1], [-9.5, -181.9], [-7.1, -204.7]];
const LINE = [...WEST, ...ROUND.slice(1), ...COURT.slice(1), ...HALL.slice(1), ...EASTCOURT.slice(1)];
// Retaining walls: along Rúa das Carretas, and along the Costa with its top in steps [distance, level]
const LOW = [[-90, -170.9], [-82.3, -196.3]], COSTA = [[-78.2, -199.9], [-49.21, -221.88], [-19.82, -244.13]], STEPS = [[0, 247.5], [9, 248.5], [18, 249.5], [32, 250.7], [46, 251.4]], LEVEL = 247.95, level = W => W.ground(13.6, -210) + .03;
const len = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]), LONG = len(COSTA[0], COSTA[1]) + len(COSTA[1], COSTA[2]), topAt = u => STEPS.findLast(s => s[0] <= u + .01)[1];
// Distance along the Costa wall and distance behind it
const onCosta = (x, z) => { let best = [0, 1e9], s = 0; for (let i = 1; i < COSTA.length; i++) { const a = COSTA[i - 1], b = COSTA[i], l = len(a, b), tx = (b[0] - a[0]) / l, tz = (b[1] - a[1]) / l, u = (x - a[0]) * tx + (z - a[1]) * tz, w = (x - a[0]) * -tz + (z - a[1]) * tx, d = Math.hypot(w, Math.max(0, -u, u - l)); if (d < Math.abs(best[1])) best = [s + Math.max(0, Math.min(l, u)), w < 0 ? -d : d]; s += l; } return best; };
const inside = (P, x, z) => { let o = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) o = !o; return o; };
const GARDEN = [...LOW.slice().reverse(), [-75.5, -167.7], [-71, -165], WEST[1]], YARD = [...COSTA, [-10, -228], [-7, -204], [-9.5, -181.9], [-30, -180], [-59, -177], [-67.3, -201.8], [-77, -199]];
export function planMedicineRear(W) {
  const b = W.buildings.find(b => b.id === ID); if (!b) return; const near = (x, z, p) => Math.hypot(x - p[0], z - p[1]) < .25, edge = (x, z, X, Z) => LINE.some((p, i) => i && (near(x, z, LINE[i - 1]) && near(X, Z, p) || near(X, Z, LINE[i - 1]) && near(x, z, p))), skip = b.skip, flush = b.flush, r = b.r[0], n = r.length / 2;
  b.sides = null; b.skip = s => skip?.(s) || edge(s.ax, s.az, s.bx, s.bz); b.flush = i => { const j = (i + 1) % n; return flush?.(i) || edge(r[2 * i], r[2 * i + 1], r[2 * j], r[2 * j + 1]); };
  W.barriers = W.barriers.filter(q => !(q.k === 'wall' && near(q.p[0], q.p[1], [-81.7, -196.34])) && !(q.k === 'retaining_wall' && near(q.p[0], q.p[1], [-77.48, -200.47])));
  // Ground behind the walls, and the street in front of the lower one, which hardly slopes across
  const wallX = z => mix(LOW[0][0], LOW[1][0], (z - LOW[0][1]) / (LOW[1][1] - LOW[0][1]));
  W.cuts.push({ fine: 8, b: [-91, -200, -70, -164], f: (x, z, h) => inside(GARDEN, x, z) && x > wallX(z) + .8 ? LEVEL - .1 : h }, { fine: 8, b: [-98, -208, -78, -168], f: (x, z, h) => { const e = z > LOW[1][1] ? wallX(z) + .9 : -78; if (x < -97 || x > e || z > -169 || z < -207) return h; const k = smooth((-169 - z) / 7) * smooth((z + 207) / 9), t = W.survey(-97, z) + .05 * (x + 97); return mix(h, Math.min(h, t), k); } });
  W.cuts.push({ fine: 8, b: [-80, -246, -6, -176], f: (x, z, h) => { if (!inside(YARD, x, z)) return h; const [u, w] = onCosta(x, z); if (Math.abs(w) < .8) return h; let t = STEPS[0][1]; for (let i = 1; i < STEPS.length; i++) t = mix(t, STEPS[i][1], smooth((u - STEPS[i][0] + .6) / .9)); return mix(h, Math.max(h, t - .12), (1 - smooth((u - 58) / 9)) * (1 - smooth((x + 24) / 12))); } });
  const g = W.buildings.find(b => b.id === GARDEN_HOUSE); if (g) { g.y = LEVEL - .1; g.h = 2.9; g.fit = g.done = 1; g.look = { m: 'w#dfddd6', up: '', f: 'k', plain: 1 }; }
  const line = P => { for (let i = 1; i < P.length; i++) { const l = len(P[i - 1], P[i]), m = Math.ceil(l / .5); for (let k = 0; k <= m; k++) W.disc(mix(P[i - 1][0], P[i][0], k / m), mix(P[i - 1][1], P[i][1], k / m), .5); } }; line(LOW); line(COSTA); line([LOW[1], ...ROUND.slice(1, 2), COSTA[0]]);
}
const H = (u, v0, v1, w) => ({ u: u - w / 2, v: v0, w, h: v1 - v0 });
// One stretch of the rear: rusticated storey, main floor and upper floor, string courses and parapet. `U` window axes, `ped` how many of them carry a pediment, `curve` for the blind round walls
function stretch(K, f, c, R, { U = [], ped = 0, curve = 0, skip = [], tops = 1 } = {}) {
  const L = f.length, lo = U.map(u => H(u, -4.5, -1.35, 1.5)), a = U.filter((_, i) => !skip.includes(i)).map(u => H(u, 1, 4.5, 1.5)), b = U.map(u => H(u, 8.4, 11.6, 1.45));
  wall(f, 'ashlar', 0, L, -14, -4.7, [], c, {}); wall(f, 'ashlar', 0, L, -4.7, 0, lo.filter((_, i) => !skip.includes(i)), c, { depth: .38 }); wall(f, 'ashlar', 0, L, 0, 7, a, c, { depth: .38 }); wall(f, 'ashlar', 0, L, 7, TOP, b, c, { depth: .38 });
  const free = (v, h, o) => { let u = 0; for (const q of [...(curve ? [] : lo), { u: L, w: 0, v: -99, h: 999 }].sort((p, q) => p.u - q.u)) { if (q.v < v + h && q.v + q.h > v) { if (q.u > u) f.box('trim', u, v, 0, q.u, v + h, o, c, 'b'); u = q.u + q.w; } } }; for (let v = -4.7; v < -.5; v += .68) free(v, .1, .07);
  f.mould('trim', scale(CORNICE, .45), 0, L, -.12, c, true); f.box('trim', 0, .3, 0, L, .42, .06, c); f.box('trim', 0, 6.75, 0, L, 7, .1, c); f.mould('trim', scale(CORNICE, .55), 0, L, 7, c, true); f.box('trim', 0, 7.75, 0, L, 7.87, .06, c); f.box('trim', 0, 12.9, 0, L, 13.05, .08, c); dentils(f, 0, L, 13.55, .08, c); f.mould('trim', scale(CORNICE, .9), 0, L, 13.72, c, true);
  f.box('ashlar', 0, TOP - .1, -.55, L, PARAPET - .2, .04, c, 'd'); f.mould('trim', scale(CORNICE, .36), 0, L, PARAPET - .3, c, true, .04); f.box('trim', 0, PARAPET - .2, -.65, L, PARAPET, .2, c, ''); if (tops) { const m = Math.max(1, Math.round(L / 2.9)); for (let i = 0; i < m; i++) shell(K, f, L * (i + .5) / m, PARAPET, -.2, .36); }
  U.forEach((u, i) => { const out = skip.includes(i); if (!out) { const h = lo[i], q = H(u, 1, 4.5, 1.5); sash(f, h, RED, R, { rows: 4, back: .26 }); f.box('trim', u - 1.05, -1.25, 0, u + 1.05, -1.05, .26, c, ''); for (const s of both) K.volute(f, u + s * .95, -1.5, .1, .14, s, .16); sash(f, q, RED, R, { rows: 3, back: .26 }); surround(f, q, c, .22, .08); if (i < ped) gable(K, f, u, 4.95, 1.25, .8, c, .3, .28); else f.box('trim', u - 1.15, 4.95, 0, u + 1.15, 5.12, .28, c, ''); f.box('trim', u - .9, .42, 0, u + .9, .9, .05, c, 'b'); }
    sash(f, b[i], RED, R, { rows: 3, back: .26 }); surround(f, b[i], c, .2, .08); f.box('trim', u - 1, 11.98, 0, u + 1, 12.12, .2, c, ''); });
}
// Blind round wall: brackets under the string course, framed panels and garlands
const catmull = P => { const o = [], g = i => P[Math.max(0, Math.min(P.length - 1, i))]; for (let i = 0; i + 1 < P.length; i++) { const m = Math.max(2, Math.round(len(P[i], P[i + 1]) / 1.3)), [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; for (let k = 0; k < m; k++) { const t = k / m; o.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); } } o.push(P.at(-1)); return o; };
function round(B, K, P, y, c, R) {
  const Q = catmull(P), n = Q.length - 1; for (let i = 0; i < n; i++) { const f = Frame.wall(B, ...Q[i + 1], ...Q[i], y), L = f.length; stretch(K, f, c, R, { curve: 1, tops: 0 }); if (i % 2) shell(K, f, L / 2, PARAPET, -.2, .36); for (const u of [L * .25, L * .75]) f.box('trim', u - .15, -.78, 0, u + .15, -.14, .3, c, '');
    if (i === 0 || i === n - 1) { strip(f, L * .5, .45, 6.7, c, .34, .14); strip(f, L * .5, 7.9, 12.85, c, .34, .14); continue; } for (const [a, b] of [[1.2, 5.9], [8.5, 12.3]]) { f.box('trim', i === 1 ? .1 : 0, a, 0, i === n - 2 ? L - .1 : L, a + .12, .07, c); f.box('trim', i === 1 ? .1 : 0, b, 0, i === n - 2 ? L - .1 : L, b + .12, .07, c); } if (i === 1) for (const [a, b] of [[1.2, 6.02], [8.5, 12.42]]) f.box('trim', L - .2, a, 0, L - .08, b, .07, c); if (i === n - 2) for (const [a, b] of [[1.2, 6.02], [8.5, 12.42]]) f.box('trim', .08, a, 0, .2, b, .07, c); garlands(K, f, 0, L, 4.9); }
}
const axes = (L, step = 4.4) => { const n = Math.max(1, Math.round(L / step)); return Array.from({ length: n }, (_, i) => L * (i + .5) / n); };
// Retaining wall with a coping, an iron railing with spear heads and pillars with stone balls
function barrier(B, K, W, a, b, top, c, { s0 = 0, pillars = [], foot }) {
  const f = Frame.wall(B, ...a, ...b, 0), L = f.length, low = Math.min(...[0, .5, 1].map(t => { const p = f.p(L * t, 0, .4); return W.ground(p[0], p[2]); })) - 1.2; f.box('ashlar', 0, low, -1.1, L, top - .22, 0, foot || c, ''); f.box('trim', -.02, top - .22, -1.14, L + .02, top, .1, c, '');
  const z = -.35; for (const v of [.12, .98]) K.rod(f, [0, top + v, z], [L, top + v, z], .018, 'paint', 5, IRON); for (let u = .08; u < L; u += .145) { f.box('paint', u - .009, top + .02, z - .009, u + .009, top + 1.18, z + .009, IRON, 'd'); if (K.fine !== false) { const q = [f.p(u - .032, top + 1.17, z), f.p(u + .032, top + 1.17, z), f.p(u, top + 1.3, z)]; B.poly('paint', q, [[0, 0], [1, 0], [.5, 1]], IRON); B.poly('paint', q.slice().reverse(), [[0, 0], [1, 0], [.5, 1]], IRON); } }
  for (const u of pillars) { f.box('trim', u - .3, top - .5, z - .34, u + .3, top + 1.35, .16, c, ''); f.box('trim', u - .37, top + 1.35, z - .4, u + .37, top + 1.5, .22, c, ''); f.lathe('trim', [[.2, 0], [.12, .12], [.24, .32], [.24, .46], [.1, .62], [0, .66]], u, top + 1.5, (z + .1) / 2, 12, c); }
  return f;
}
export function medicineRear(B, K, W, c) {
  const y = level(W), R = random(ID + 7); K.c = c; const side = (P, o = {}) => { for (let i = 1; i < P.length; i++) { const f = Frame.wall(B, ...P[i], ...P[i - 1], y), L = f.length; stretch(K, f, c, R, L > 3.4 ? { U: axes(L), ...o } : {}); } };
  const U = [3.6, 7.7, 12.1, 16.3, 20.2, 25.2, 30.4, 34.5], w = Frame.wall(B, ...WEST[1], ...WEST[0], y); stretch(K, w, c, R, { U, ped: 2, skip: [5] }); strip(w, .7, 7.9, 12.85, c); strip(w, .7, .45, 6.7, c);
  { // Bay window of the west side: three faces with a window each, a cornice and a low tiled roof
    const P = [[22.5, 0], [23.6, 1.6], [26.8, 1.6], [27.9, 0]].map(([u, o]) => w.p(u, 0, o)), cap = [[22.3, .05], [23.5, 1.95], [26.9, 1.95], [28.1, .05]]; for (let i = 1; i < 4; i++) { const g = Frame.wall(B, P[i - 1][0], P[i - 1][2], P[i][0], P[i][2], y), L = g.length, k = i === 2 ? 1.5 : .85, h = H(L / 2, 1, 4.5, k), q = H(L / 2, -4.5, -1.35, k); wall(g, 'ashlar', 0, L, -6, 0, [q], c, { depth: .3 }); wall(g, 'ashlar', 0, L, 0, 6.3, [h], c, { depth: .3 }); for (const o of [h, q]) { sash(g, o, RED, R, { rows: 3, back: .22 }); surround(g, o, c, .14, .06); } g.mould('trim', scale(CORNICE, .45), 0, L, -.12, c, true); g.mould('trim', scale(CORNICE, .5), 0, L, 5.9, c, true); }
    const e = cap.map(([u, o]) => w.p(u, 6.35, o)), t = [w.p(23.6, 7, .05), w.p(26.8, 7, .05)], tile = lin('#b4684a'); for (const q of [[e[0], e[1], t[0]], [e[1], e[2], t[1], t[0]], [e[2], e[3], t[1]]]) B.poly('roof', q, q.map(p => [p[0] + p[2], p[1]]), tile); }
  round(B, K, ROUND, y, c, R); round(B, K, HALL, y, c, R); side(COURT); side(EASTCOURT);
  const WALL = [c[0] * .94, c[1] * .93, c[2] * .9, .7], l = len(...LOW), m = [0, 1].map(k => mix(LOW[0][k], LOW[1][k], .52)); barrier(B, K, W, m, LOW[0], LEVEL, c, { pillars: [.3, l * .52 - .35], foot: WALL }); barrier(B, K, W, LOW[1], m, LEVEL, c, { pillars: [.35], foot: WALL });
  const at = u => { const a = len(COSTA[0], COSTA[1]); return u < a ? COSTA[0].map((p, k) => mix(p, COSTA[1][k], u / a)) : COSTA[1].map((p, k) => mix(p, COSTA[2][k], (u - a) / (LONG - a))); }, stops = [...STEPS.map(s => s[0]), len(COSTA[0], COSTA[1]), 60, LONG].sort((a, b) => a - b); for (let i = 1; i < stops.length; i++) { const a = stops[i - 1], b = stops[i]; if (b - a < .05) continue; const f = barrier(B, K, W, at(b), at(a), topAt(a), c, { pillars: STEPS.some(s => s[0] === a) && a || a === 60 ? [f0(at(a), at(b)) - .32] : [], foot: WALL }); if (a <= 36 && b > 36) gate(K, f, b - 36.3, W, c); }
  // Cable along both walls under the coping
  for (const [a, b, v] of [[LOW[1], LOW[0], 245.9]]) { const f = Frame.wall(B, ...a, ...b, 0), n = 16; for (let i = 0; i < n; i++) K.rod(f, [f.length * i / n, v + (i % 2) * .06, .05], [f.length * (i + 1) / n, v + ((i + 1) % 2) * .06, .05], .022, 'iron', 4, IRON); }
}
const f0 = (a, b) => len(a, b);
// Red double door in the wall of the Costa, with a barred opening between two brackets above it
function gate(K, f, u, W, c) {
  const p = f.p(u, 0, .3), v = W.ground(p[0], p[2]) + .15, w = .95; f.box('trim', u - w - .3, v - .6, 0, u - w, v + 2.95, .12, c, ''); f.box('trim', u + w, v - .6, 0, u + w + .3, v + 2.95, .12, c, ''); f.box('trim', u - w - .3, v + 2.65, 0, u + w + .3, v + 2.95, .12, c, ''); f.box('trim', u - w - .5, v + 2.95, 0, u + w + .5, v + 3.15, .4, c, ''); f.box('trim', u - w, v - .6, 0, u + w, v, .3, c, '');
  for (const s of both) { const a = s < 0 ? u - w : u + .01, b = s < 0 ? u - .01 : u + w; f.box('paint', a, v, 0, b, v + 2.65, .03, RED, ''); for (let i = 0; i < 2; i++) for (let j = 0; j < 5; j++) f.box('paint', a + .08 + i * .43, v + .12 + j * .5, .03, a + .44 + i * .43, v + .5 + j * .5, .055, RED, ''); }
  f.rect('pane', u - .62, v + 3.25, u + .62, v + 3.95, .02, [.03, .035, .04, .9]); for (let i = 0; i <= 8; i++) f.box('iron', u - .62 + i * .155 - .01, v + 3.25, .03, u - .62 + i * .155 + .01, v + 3.95, .05, IRON, ''); for (const s of both) K.volute(f, u + s * .8, v + 3.6, .1, .2, s, .2); f.box('trim', u - 1.15, v + 4, 0, u + 1.15, v + 4.18, .35, c, '');
}
