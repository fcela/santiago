// Rúa do Monte dos Postes: the street runs in a cutting between two walls of coarse stone, with an upper lane and its houses on the west side, from pictures taken from cars in 2021, 2023 and 2026 (Mapillary)
// and the aerial picture of the IGN. The terrain model smooths the cutting away, so its depth comes from the height of the walls in the pictures. Rows in the format of terrace.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { car } from './cars.js';
import { evergreen } from './dressing.js';
import { random } from './houses.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, mix = (a, b, t) => a + (b - a) * t, ease = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
const WHITE = '#dedcd5', CREAM = '#d6ccb2', blank = (x, z, c) => [x, z, 0, c, { g: 2.9, G: '', U: [] }];
const T = {
  1105831506: [[1447.9, -716.4, 5.6, WHITE, { g: 2.8, f: '#5a5d5e', G: 'D.3:.9#4a4038 W.7:1', U: ['w2:1'] }], [1443.1, -717.7, 0, WHITE, { g: 2.8, f: '#8d9092', G: '', U: ['w1:1'], at: [[.4]] }]],
  1105831505: [[1449.1, -710.3, 6.2, WHITE, { g: 2.8, f: '#5a5d5e', G: 'W.16:.95 D.5:.95#4a4038 W.84:.95', U: ['w3:.95'] }], blank(1439.3, -708.2, WHITE)],
  1105831504: [[1450.7, -701.2, 6, CREAM, { g: 2.9, f: '#5a5d5e', G: 'G.25:2.6#7b6a58 D.6:.95#4a4038 W.84:1.1', U: ['w3:1.1'] }], [1447.4, -695, 0, CREAM, { g: 2.9, f: '#5a5d5e', G: '', U: ['w2:1'] }]]
};
// Faces of both walls from north to south [z, x]
const WEST = [[-748, 1439], [-743.3, 1442.4], [-741, 1444.7], [-737, 1447], [-731, 1449], [-657, 1465.6]], EAST = [[-764, 1458], [-748.4, 1461.4], [-730.6, 1464.8], [-715.5, 1468.3], [-696.4, 1472.4], [-677.9, 1476.5], [-664, 1479.6]];
const at = (l, z) => { for (let i = 1; i < l.length; i++) if (z <= l[i][0]) return mix(l[i - 1][1], l[i][1], Math.max(0, (z - l[i - 1][0]) / (l[i][0] - l[i - 1][0]))); return l.at(-1)[1]; };
const deep = z => 2.3 * ease((z + 756) / 20) * ease((-655 - z) / 24), road = (W, z) => W.survey(at(EAST, z) - 7.5, z) - deep(z), lane = (W, z) => W.survey(at(WEST, z) - 2, z), rise = z => 1.9 * ease((z + 764) / 14) * ease((-672 - z) / 16);
const KERB = [[-742, -712], [-706, -672]], SHRUB = [1493.5, -642.3];
// Paving: parking strip and pavement under the east wall, narrow pavement under the west wall
export function montePostesSurface(fill) { const band = (l, a, b, z0, z1) => { const P = [], Q = []; for (let z = z0; z <= z1; z += 3) { P.push(at(l, z) + a, z); Q.unshift(at(l, z) + b, z); } return [...P, ...Q]; }; fill([band(EAST, -8.6, .4, -758, -666)], 'asphalt'); fill([band(EAST, -2.6, .4, -758, -666)], 'concrete'); fill([band(WEST, -.3, 1.7, -742, -658)], 'concrete'); }
export function planMontePostes(W) {
  planTerrace(W, T); const inside = p => p[0] > 1438 && p[0] < 1482 && p[1] > -760 && p[1] < -655; W.barriers = W.barriers.filter(b => !(b.k === 'retaining_wall' && inside(b.p))); W.trees = W.trees.filter(([x, z]) => !(z > -764 && z < -655 && x > at(WEST, z) - 1.5 && x < at(EAST, z) + 1.5) && Math.hypot(x - SHRUB[0], z - SHRUB[1]) > 3.4);
  W.cuts.push({ fine: 8, b: [1436, -764, 1492, -652], f: (x, z, h) => { const a = at(WEST, z), b = at(EAST, z); if (x > b + .85) return h + rise(z) * ease((b + 9 - x) / 8); if (x < a - .85) return h; return mix(h, road(W, z), ease((z + 764) / 8) * ease((-652 - z) / 6) * (z < -742 ? ease((x - a) / 3) : 1)); } });
  W.city.lamp = W.city.lamp.filter(p => !inside(p));
  for (let z = -742; z < -659; z += .4) W.disc(at(WEST, z) - .2, z, .3); for (let z = -762; z < -666; z += .4) W.disc(at(EAST, z) + .2, z, .3); W.disc(...SHRUB, 2.8);
  for (const [a, b] of KERB) for (let z = a; z < b; z += .8) W.disc(at(EAST, z) - 3.9, z, .9);
}
export function montePostes(B, K, W, c) {
  terrace(B, K, W, c, T); const R = random(1450), ROCK = ['#7d7873', '#75706b', '#85807a'].map(h => lin(h, .6)), CONC = lin('#85817a', .8), RUST = lin('#4b3f38'), STEEL = lin('#959a9c'), GREEN = ['#5f7a3e', '#6f8a48', '#536c38'].map(h => lin(h));
  // East wall: coarse blocks under a band of concrete. West wall: lower, with the railing of the lane on top
  const wall = (l, z0, z1, side, top, band) => { for (let z = z0; z < z1 - .01; z += 2) { const e = Math.min(z1, z + 2), P = [at(l, z), z], Q = [at(l, e), e], [p, q] = side > 0 ? [P, Q] : [Q, P], f = Frame.wall(B, ...p, ...q, 0), L = f.length, tp = top(p[1]), tq = top(q[1]), lo = Math.min(road(W, z), road(W, e)) - .6, m = ROCK[(z / 2 | 0) % 3 + 3 * ((z / 2 | 0) % 3 < 0)], k = band ? .85 : .16; const quad = (mat, v0, v1, w, col) => B.quad(mat, f.p(0, v0 ?? lo, w), f.p(L, v0 ?? lo, w), f.p(L, (v1 ?? 0) + tq, w), f.p(0, (v1 ?? 0) + tp, w), -z, v0 ?? lo, -z + L, tp, col);
    quad('rubble', null, -k, 0, m); B.quad('fine', f.p(0, tp - k, .05), f.p(L, tq - k, .05), f.p(L, tq, .05), f.p(0, tp, .05), 0, 0, L, k, CONC); B.quad('fine', f.p(-.14, tp, .05), f.p(L + .14, tq, .05), f.p(L + .14, tq, -1.05), f.p(-.14, tp, -1.05), 0, 0, L, 1.1, CONC, [0, 1, 0]); B.quad('fine', f.p(L, lo, -1.05), f.p(0, lo, -1.05), f.p(0, tp, -1.05), f.p(L, tq, -1.05), 0, 0, L, 3, CONC);
    if (R() < .45) { const s = f.p(R() * L, 0, -.1); evergreen(B, s[0], Math.min(tp, tq) - .45 - R() * .5, s[2], .35 + R() * .3, .5 + R() * .4, GREEN[R() * 3 | 0]); }
    if (!band) { K.rod(f, [0, tp, -.3], [0, tp + 1.15, -.3], .035, 'iron', 6, RUST); for (const h of [.35, .75, 1.13]) K.rod(f, [0, tp + h, -.3], [L, tq + h, -.3], .026, 'iron', 6, RUST); } } };
  wall(EAST, -762, -667, 1, z => mix(road(W, z) + .7, W.survey(at(EAST, z) + 2, z) + rise(z) + .95, ease((-664 - z) / 10)), 1); wall(WEST, -743, -658, -1, z => Math.max(road(W, z) + .2, lane(W, z) + .18), 0);
  // End faces towards the crossing
  for (const [l, z, s] of [[EAST, -667, -1], [WEST, -658, 1]]) { const x = at(l, z), y = road(W, z); B.quad('rubble', [x + (s < 0 ? 0 : -1.05), y - .6, z], [x + (s < 0 ? 1.05 : 0), y - .6, z], [x + (s < 0 ? 1.05 : 0), y + (s < 0 ? 1.1 : .25), z], [x + (s < 0 ? 0 : -1.05), y + (s < 0 ? 1.1 : .25), z], 0, 0, 1, 1.5, ROCK[0]); }
  for (const [a, b] of KERB) for (let z = a + 2.3; z < b - 2; z += 5.4) { const x = at(EAST, z) - 3.9; if (R() < .9) car(B, x, z, Math.atan2(at(EAST, z + 2) - at(EAST, z - 2), 4), R, W); }
  // Tall lamps with a curved arm
  for (const [z, side] of [[-727, 1], [-697, -1], [-667, 1]]) { const x = side > 0 ? at(WEST, z) + 1.3 : at(EAST, z) - 1.6, f = new Frame(B, [x, W.ground(x, z), z], [side, 0, 0], [0, 0, side]); K.rod(f, [0, 0, 0], [0, 7.2, 0], .07, 'metal', 8, STEEL); let p = [0, 7.2, 0]; for (let i = 1; i <= 7; i++) { const a = Math.PI / 2 * i / 7, q = [1.9 * (1 - Math.cos(a)), 7.2 + 1.3 * Math.sin(a), 0]; K.rod(f, p, q, .05, 'metal', 6, STEEL); p = q; } f.box('paint', 1.85, 8.44, -.13, 2.65, 8.56, .13, lin('#5b6063'), ''); }
  evergreen(B, SHRUB[0], W.ground(...SHRUB) - .2, SHRUB[1], 2.9, 4.6, lin('#4f7038'));
  { const x = at(WEST, -657) + 1, z = -655.5, f = new Frame(B, [x, W.ground(x, z), z], [1, 0, 0], [0, 0, 1]).turn(Math.PI); K.rod(f, [0, 0, 0], [0, 2.9, 0], .035, 'metal', 6, STEEL); const P = [...Array(8)].map((_, i) => f.p(Math.cos((i + .5) * Math.PI / 4) * .42, 2.6 + Math.sin((i + .5) * Math.PI / 4) * .42, .05)); B.poly('paint', P, P.map((_, i) => [i / 8, 0]), lin('#b23a34'), f.n); f.box('paint', -.26, 2.53, .05, .26, 2.67, .058, lin('#e9e9e6'), ''); }
}
