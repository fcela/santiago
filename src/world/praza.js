// Praza da Inmaculada, from panoramas of October 2026 (Mapillary): the arcaded house on the east side, the sunken court before the north front of the cathedral with its stairs,
// the wall with stone seats, the two obelisks, and the raised gardens with their cypresses. Positions of walls and tree rings follow OpenStreetMap; heights were estimated in the panoramas.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { random } from './houses.js';
import { vine } from './parra.js';
import { planTerrace, walkway } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, STONE = '#a09680', WHITE = '#e4e4df', RED = '#6e3a35';
const HOUSE = 539736792, NW = [116.7, -62.5], SW = [121.2, -40.4], AT = [...Array(8)].map((_, i) => (i + .5) / 8), PIERS = AT.map(p => [p, 2.02]), LEVEL = 4.35;
const F = groundFloors([], STONE, STONE), base = { m: 'ashlar', f: WHITE, t: 's', s: 1 };
F.T[HOUSE] = [
  [118.95, -51.45, 0, STONE, { ...base, g: LEVEL, G: AT.map((p, i) => `${i === 3 ? 'D' : 'S'}${String(+p.toFixed(3)).slice(1)}:${i === 3 ? 1.5 : 1.55}${i === 3 ? '#3a2a22' : RED}`).join(' '), P: { at: PIERS, d: 2.55, s: 2.25, c: '#a59a85', open: [1, 1] }, U: ['d8:1.12', 'w8:.98'], a: [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => [Math.max(0, i / 8 - .008), Math.min(1, i / 8 + .008), LEVEL, 11.1, '#a89e88', 'ashlar']) }],
  [120.4, -63.45, 0, STONE, { ...base, g: LEVEL, G: `S.32:1.7${RED} H.83:1.7`, U: ['d2:1.1', 'w2:.98'] }],
  [125.25, -41.3, 0, STONE, { ...base, g: LEVEL, G: `H.16:1.7 S.55:1.8${RED} D.84:1.1#33291f`, U: ['db:1.1', 'w2:.9'], at: [[.35, .75], [.35, .75]] }]
];
// Tránsito da Quintana: the low café with its stone cornice, the white gable behind it and the house with the awning
const CAFE = 193133634, GABLE = 193133623, SHOP = 537852588, PALE = '#dedcd6', BLACK = '#1d2022', PLANKS = '#2b332d';
F.T[CAFE] = [[135.35, -35.15, 0, PALE, { g: 3.5, G: `D.22:1.3${PLANKS} O.61:1 O.86:1`, t: 's', a: [[0, 1, 0, .35, STONE, 'ashlar'], [.425, .455, 0, 3.4, STONE, 'ashlar'], [.965, 1, 0, 3.4, STONE, 'ashlar'], [0, .425, 3.02, 4.6, STONE, 'ashlar'], [.425, 1, 3.32, 4.6, STONE, 'ashlar']] }], [139.8, -28, 0, '#a89c86', { g: 3.5, m: 'ashlar', G: `W.3:1.1#23312a W.75:1.1#23312a`, t: 's' }]];
F.T[SHOP] = [133.4, -42.5, 0, '#c9c6bd', { g: 3.3, G: `M.17:2${PLANKS} S.7:2.3${BLACK}`, t: 's', s: 1, f: WHITE, U: ['w3:1.35,1.35,.8', 'w3:1.1', 'w3:1.1'], w: [[.52, .9, 2.35, '#6d6b64', 1]], a: [[.3, .5, 2.6, 2.95, STONE, 'ashlar']] }];
F.T[GABLE] = [143.7, -34.6, 0, PALE, { g: 3.6, G: '', U: ['w2:.75', 'w2:.75', 'w1:.8'], at: [[.62, .8], [.55, .82], [.55]], t: 's', f: '#4f8a90', a: [[.96, 1, 3.6, 11, STONE, 'ashlar']] }];
// Parapet between the court and the street above it, seat wall, and the edge at the head of the stairs, from east to west
const EAST = [[114.9, -35.1], [109.7, -56.4]], SEAT = [[109.7, -56.4], [102.2, -54.9]], TURN = [[102.2, -54.9], [100.5, -57.4]], HEAD = [[100.5, -57.4], [89.3, -54.2]], RUN = 2.9, TOP = 264.85, STEPS = 7;
const court = (x, z) => 261.25 + .03 * (x - 90) + .035 * Math.max(0, -44 - z), clamp = v => Math.max(0, Math.min(1, v)), side = ([[ax, az], [bx, bz]], x, z) => ((x - ax) * (bz - az) - (z - az) * (bx - ax)) / Math.hypot(bx - ax, bz - az);
// Outlines of the two gardens inside their walls, painted as lawn by ground.js
export const GARDENS = [[[83.7, -84.7], [98.2, -86.8], [98.7, -84.2], [103.3, -85], [106.3, -66], [93.1, -62.7], [90.2, -62.8], [88.4, -63.9], [86.8, -65.5], [86.1, -67.3]], [[115, -86.9], [119.1, -87.6], [118.7, -90], [133.4, -92.8], [135.4, -79], [135.2, -76.3], [133.8, -74.4], [131.5, -73], [117.9, -69.3]]];
const within = (P, x, z) => { let k = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) k = !k; return k; }, raised = (g, x) => g ? .38 : .38 + .62 * clamp((104 - x) / 16);
// Distance from the point to the segment p-q
const inset = (p, q, x, z) => { const X = q[0] - p[0], Z = q[1] - p[1], t = clamp(((x - p[0]) * X + (z - p[1]) * Z) / (X * X + Z * Z)); return Math.hypot(x - p[0] - X * t, z - p[1] - Z * t); };
// Cypresses at the centres of the mapped rings: x, z, height, radius
const TALL = [[91.4, -68.8, 9.6, 1.25], [100.3, -70.4, 7.4, .85], [90, -78.6, 7.4, .85], [99, -79.9, 6.6, .8], [121.5, -75.6, 5.4, .7], [120.4, -83.8, 6.6, .8], [131, -77.4, 4.9, .65], [129.4, -85.8, 5.2, .7]];
export function planPraza(W) {
  planTerrace(W, F.T); for (const b of W.buildings) { if (b.id === HOUSE) b.look.arcade = false; if (b.id === CAFE) { b.h = W.ground(135, -35) + 3.45 - b.y; b.roof = null; } } walkway(W, [[NW, SW, PIERS]], 2.6);
  const mine = b => { const n = b.p.length / 2, x = b.p.filter((_, i) => i % 2 === 0).reduce((a, v) => a + v, 0) / n, z = b.p.filter((_, i) => i % 2).reduce((a, v) => a + v, 0) / n; return (b.k === 'retaining_wall' && Math.hypot(b.p[0] - 114.9, b.p[1] + 35.1) < .5) || (b.k === 'fence' && x > 88 && x < 100 && z > -56 && z < -51) || (b.k === 'hedge' && TALL.some(t => Math.hypot(t[0] - x, t[1] - z) < .6)) || (b.k === 'wall' && n > 5 && GARDENS.some(P => P.filter(q => b.p.some((v, i) => i % 2 === 0 && Math.hypot(q[0] - v, q[1] - b.p[i + 1]) < .3)).length > 2)); };
  W.barriers = W.barriers.filter(b => !mine(b));
  W.cuts.push({ fine: 8, b: [84, -58, 115.5, -34], f(x, z, h) {
    if (side(EAST, x, z) < -.65 || (x > 102.2 && side(SEAT, x, z) < -.7) || (x > 100.5 && x <= 102.2 && side(TURN, x, z) < .2)) return h; const d = x > 100.5 ? RUN : side(HEAD, x, z); if (d <= 0) return h; const low = Math.min(h, court(x, z));
    return x < 89.3 ? h + (low - h) * clamp((x - 84) / 5) * clamp(d / 4) : h + (low - h) * clamp(d / RUN) - (d < RUN ? .1 * clamp(d / .4) : 0); } });
  GARDENS.forEach((P, g) => { const X = P.map(p => p[0]), Z = P.map(p => p[1]); W.cuts.push({ fine: 8, b: [Math.min(...X), Math.min(...Z), Math.max(...X), Math.max(...Z)], f: (x, z, h) => within(P, x, z) && P.every((p, i) => inset(p, P[(i + 1) % P.length], x, z) > .5) ? h + raised(g, x) : h }); });
  const block = (p, q, r = .3) => { const n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / .4); for (let k = 0; k <= n; k++) W.disc(p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n, r); };
  for (const [p, q] of [EAST, SEAT, TURN]) block(p, q); block([89.3, -54.2], [89.4, -51.2]); for (const P of GARDENS) P.forEach((p, i) => block(p, P[(i + 1) % P.length])); for (const [x, z] of TALL) W.disc(x, z, .5);
  W.city.wall = W.city.wall.filter(p => Math.hypot(p[0] - 108.82, p[1] + 55.32) > .3); // no lamp stands on the seat wall
  // The flight between the obelisks, from the foot up
  const [e, w] = HEAD, L = Math.hypot(w[0] - e[0], w[1] - e[1]), n = [(w[1] - e[1]) / L, -(w[0] - e[0]) / L], drop = W.ground(95, -56.9) - W.ground(95.8, -52.4);
  W.city.steps.push([...Array(STEPS)].map((_, i) => { const d = RUN * (1 - i / STEPS); return [w[0] + n[0] * d, w[1] + n[1] * d, e[0] + n[0] * d, e[1] + n[1] * d, drop * i / STEPS]; }));
}
export function praza(B, K, W, c) {
  drawGroundFloors(B, K, W, c, F); K.c = c; const R = random(539736792), near = K.fine !== false, up = [0, 1, 0], ground = (x, z) => W.ground(x, z);
  // Glazed attic set back on the roof of the house
  { const b = W.buildings.find(b => b.id === HOUSE), f = Frame.wall(B, ...NW, ...SW, b.y + b.h), L = f.length, u0 = L * .33, u1 = L * .75, w = lin(WHITE); f.box('paint', u0, -.2, -4.2, u1, 1.85, -1.1, w, 'b'); f.box('roof', u0 - .3, 1.85, -4.5, u1 + .3, 2, -.8, lin('#a8694b'), ''); const N = 9; for (let i = 0; i < N; i++) { const a = u0 + .12 + (u1 - u0 - .24) * i / N, e = u0 + .12 + (u1 - u0 - .24) * (i + 1) / N; f.rect('glass', a + .07, .75, e - .07, 1.65, -1.08, [1, 1, 1, R()]); f.box('paint', (a + e) / 2 - .02, .75, -1.08, (a + e) / 2 + .02, 1.65, -1.05, w, ''); } }
  { const f = Frame.wall(B, 136.8, -27.8, 142.8, -28.1, ground(139.8, -27)); vine(f, .1, f.length - .1, 2.5, 3.7, .05, .4, near ? 1500 : 600, R); }
  // Parapet along the street above the court, its top following the pavement
  const slope = (p, q, yp, yq) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), t = [(q[0] - p[0]) / l, (yq - yp) / l, (q[1] - p[1]) / l]; return [new Frame(B, [p[0], yp, p[1]], t, [-t[2], 0, t[0]]), l]; };
  { const [p, q] = EAST, n = 6, at = k => [p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n], y = P => ground(P[0] + .8, P[1] - .2); for (let k = 0; k < n; k++) { const a = at(k), e = at(k + 1), [f, l] = slope(a, e, y(a), y(e)); f.box('ashlar', 0, -2.6, -.24, l, .72, .24, c, ''); f.box('trim', 0, .72, -.28, l, .86, .28, c, ''); const out = f.n[0] > 0 ? 1 : -1; f.box('slabs', 0, -.4, Math.min(out * .2, out * 1.7), l, .03, Math.max(out * .2, out * 1.7), c, 'b'); } }
  // Wall with three tiers of seats towards the street; its top is level and the seats run out into the rising pavement
  { const f = Frame.wall(B, ...SEAT[1], ...SEAT[0], 0), L = f.length, s = f.n[2] < 0 ? 1 : -1, a = v => Math.min(0, s * v), b = v => Math.max(0, s * v); f.box('ashlar', 0, 260.8, -.26, L, TOP, .26, c, ''); f.box('trim', -.05, TOP, -.3, L + .05, TOP + .13, .3, c, '');
    for (const [i, h] of [.5, .95, 1.4].entries()) { const w = .26 + .44 * (i + 1); f.box('ashlar', 0, 262, a(w), L, TOP - h - .12, b(w), c, 'b'); f.box('trim', -.03, TOP - h - .12, a(w + .05), L, TOP - h, b(w + .05), c, 'b'); }
    const [p, q] = TURN, g = Frame.wall(B, ...p, ...q, 0); g.box('ashlar', -.2, 260.8, -.26, g.length - .3, TOP - .25, .26, c, ''); g.box('trim', -.2, TOP - .25, -.3, g.length - .3, TOP - .12, .3, c, ''); }
  // Obelisks on square pedestals at both ends of the head of the stairs
  for (const [x, z] of [[100.6, -57.7], [89.2, -54.7]]) { const f = new Frame(B, [x, ground(x, z - .5), z], [.961, 0, -.275], [.275, 0, .961]), sq = (r, a, b, m = 'trim') => f.box(m, -r, a, -r, r, b, r, c, ''); sq(.42, -1.2, .2); sq(.34, .2, 1.05, 'ashlar'); sq(.42, 1.05, 1.2); sq(.27, 1.2, 1.32);
    const Q = [[-1, 1], [1, 1], [1, -1], [-1, -1]], ring = (r, v) => Q.map(([a, b]) => f.p(a * r, v, b * r)), lo = ring(.25, 1.32), hi = ring(.13, 3.75), tip = f.p(0, 3.98, 0); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, n = [f.n, f.t, f.n.map(v => -v), f.t.map(v => -v)][i]; B.poly('trim', [lo[i], lo[j], hi[j], hi[i]], [[0, 0], [.5, 0], [.4, 2.4], [.1, 2.4]], c, n); B.poly('trim', [hi[i], hi[j], tip], [[0, 0], [.26, 0], [.13, .3]], c, n); } }
  const foot = (x, z) => [x + (HEAD[1][1] - HEAD[0][1]) / 11.65 * RUN, z - (HEAD[1][0] - HEAD[0][0]) / 11.65 * RUN];
  // Pierced stone balustrade down the west side, ending in a post with an iron cresting
  { const p = [89.3, -54.2], q = foot(...p), [f, l] = slope(p, q, ground(p[0], p[1] - .3), ground(q[0] + .3, q[1] + .4)), iron = lin('#26292b', .2); f.box('ashlar', 0, -1, -.17, l, .22, .17, c, ''); f.box('trim', 0, .85, -.2, l, 1, .2, c, ''); const n = 6; for (let i = 0; i <= n; i++) { const u = l * i / n; f.box('trim', Math.max(0, u - .11), .22, -.13, Math.min(l, u + .11), .85, .13, c, ''); } for (const v of [.22, .75]) f.box('trim', 0, v, -.13, l, v + .1, .13, c, '');
    const g = new Frame(B, [q[0], ground(q[0] + .3, q[1] + .4), q[1]], [1, 0, 0], [0, 0, 1]); g.box('ashlar', -.27, -.4, -.27, .27, 1.05, .27, c, ''); g.box('trim', -.33, 1.05, -.33, .33, 1.17, .33, c, ''); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { K.rod(g, [a * .22, 1.17, b * .22], [a * .22, 1.6, b * .22], .014, 'iron', 5); K.rod(g, [a * .22, 1.6, b * .22], [0, 1.95, 0], .012, 'iron', 5); } for (const v of [1.3, 1.6]) for (const [a, b] of [[[-.22, -.22], [.22, -.22]], [[.22, -.22], [.22, .22]], [[.22, .22], [-.22, .22]], [[-.22, .22], [-.22, -.22]]]) K.rod(g, [a[0], v, a[1]], [b[0], v, b[1]], .012, 'iron', 5); }
  // Two low worn cheek walls that divide the flight in three
  for (const k of [.24, .7]) { const p = [HEAD[1][0] + (HEAD[0][0] - HEAD[1][0]) * k, HEAD[1][1] + (HEAD[0][1] - HEAD[1][1]) * k], q = foot(...p), [f, l] = slope(p, q, ground(p[0], p[1] - .3), ground(q[0], q[1] + .4)); f.box('ashlar', -.1, -1, -.27, l, .34, .27, c, ''); f.box('trim', -.05, .34, -.2, l - .1, .44, .2, c, ''); }
  // Garden walls: the top stands a hand above the lawn
  GARDENS.forEach((P, g) => P.forEach((p, i) => { const q = P[(i + 1) % P.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(L / 3)), at = k => [p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n], y = a => W.survey(...a) + raised(g, a[0]) + .1; if (L > 7 && L < 7.8) return; for (let k = 0; k < n; k++) { const a = at(k), b = at(k + 1), [f, l] = slope(a, b, y(a), y(b)); f.box('ashlar', -.05, -2, -.24, l + .05, -.04, .24, c, ''); f.box('trim', -.05, -.04, -.29, l + .05, .1, .29, c, ''); } }));
  // Planting
  const GREEN = ['#33491f', '#24361a', '#41592a', '#1d2d16', '#4f6a33'].map(h => lin(h)), GREY = ['#5d6b4c', '#4b5a3e', '#74825f', '#3d4a33', '#87936f'].map(h => lin(h)), HERBS = [['#55692c', '#6d7f35', '#3f5322', '#7c5a78', '#8a4f74'], ['#4f6a2c', '#7b8b3c', '#91984a', '#3f5524', '#5e7733']].map(p => p.map(h => lin(h)));
  const tuft = (o, d, l, w, C) => { const s = [d[2] + (R() - .5) * .8, (R() - .5) * .9, -d[0] + (R() - .5) * .8], m = Math.hypot(...s) || 1, at = (a, b) => [0, 1, 2].map(i => o[i] + d[i] * l * a + s[i] / m * w * b); B.poly('paint', [at(0, -.35), at(0, .35), at(.55, .6), at(1, 0), at(.55, -.6)], [[0, 0], [1, 0], [1, .5], [.5, 1], [0, .5]], C[R() * 5 | 0]); };
  const P = [[.4, .04], [.8, .12], [1, .28], [.96, .42], [.8, .6], [.5, .8], [.2, .95], [0, 1]], wide = t => { for (let i = 1; i < P.length; i++) if (t <= P[i][1]) { const a = P[i - 1], b = P[i]; return a[0] + (b[0] - a[0]) * Math.max(0, (t - a[1]) / (b[1] - a[1])); } return 0; };
  for (const [x, z, h, r] of TALL) { const y = ground(x, z), f = new Frame(B, [x, y, z], [1, 0, 0], [0, 0, 1]); f.lathe('paint', [[0, .1], ...P.map(([a, b]) => [a * r * .8, h * b])], 0, 0, 0, near ? 14 : 8, GREEN[3]); for (let i = Math.round((near ? 330 : 210) * h * r ** .7); i--;) { const t = .02 + .97 * (1 - Math.sqrt(R())), a = R() * 6.283, q = wide(t) * r * (.82 + R() * .2 + .08 * Math.sin(a * 4 + t * 19)), o = .3 + R() * .3; tuft([x + Math.cos(a) * q, y + t * h, z + Math.sin(a) * q], [Math.cos(a) * o, .9, Math.sin(a) * o], near ? .26 + R() * .22 : .36 + R() * .24, near ? .12 : .16, GREEN); } }
  for (const [x, z, r] of [[128.4, -75.5, 1.25], [124.4, -74.3, 1.1]]) { const y = ground(x, z); for (let i = near ? 1100 : 500; i--;) { const a = R() * 6.283, b = Math.acos(2 * R() - 1), d = [Math.sin(b) * Math.cos(a), Math.cos(b), Math.sin(b) * Math.sin(a)], k = r * (.55 + R() * .45); tuft([x + d[0] * k, y + r * .95 + d[1] * k * .9, z + d[2] * k], [d[0], d[1] + .3, d[2]], .24 + R() * .2, .09, GREY); } }
  // Tall herbs in the beds nearest the street
  for (const [x0, z0, x1, z1, n, C] of [[89.2, -65.4, 94.2, -66.4, 34, 0], [97.4, -67.3, 103.6, -68.4, 34, 1], [88, -70, 89.6, -73, 16, 0], [119.6, -72.6, 125.4, -74, 26, 1]]) for (let i = 0; i < n; i++) { const t = R(), x = x0 + (x1 - x0) * t + (R() - .5) * 1.6, z = z0 + (z1 - z0) * t + (R() - .5) * 1.4, y = ground(x, z), h = .4 + R() * .5; for (let k = near ? 26 : 12; k--;) { const a = R() * 6.283, s = R() * .42; tuft([x + Math.cos(a) * s, y + R() * h * .6, z + Math.sin(a) * s], [Math.cos(a) * .4, .9, Math.sin(a) * .4], .22 + R() * .2, .07, HERBS[C]); } }
}
