// Rúa da Altiboia, the lane that climbs north from Rúa da Fonte dos Concheiros, with the open car park beside it, from pictures taken in January 2015, April 2022 and February 2024 (Mapillary) and the aerial picture of the IGN:
// house with a blank red gable, its neighbour with a glazed top floor, flats with dark glazed bays, a clipped hedge six metres high, an overgrown bank, wooden poles with their wires. Rows in the format of terrace.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { car } from './cars.js';
import { evergreen } from './dressing.js';
import { random } from './houses.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, mix = (a, b, t) => a + (b - a) * t, mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const RED = '#8e4a45', SALMON = '#c79d88', STONE = '#b7ab98', blank = (x, z, c, o = {}) => [x, z, 0, c, { g: 2.9, G: '', U: [], ...o }];
const FLATS = { m: 'ashlar', g: 3.1, f: '#2f3437' };
const T = {
  1120656126: [[1135.2, -552.9, 0, SALMON, { g: 2.9, t: '#a9594d', f: '#e2e0da', G: 'D.2:1#6d4438 W.55:1 W.82:1', U: ['w3:1', 'w3:1'] }], blank(1139.8, -556.1, RED)],
  1120656127: [[1134, -545.5, 0, SALMON, { g: 2.9, t: '#a9594d', f: '#e2e0da', G: 'D.24:1#6d4438 W.7:1.1', U: ['w2:1.1', '0'], y: [[.06, .94, 1, 1, '#d9d7d0', .5]] }], blank(1138.7, -541.2, '#9b9a94', { a: [[0, 1, 2.9, 10, '#8f9290', 'plaster']] }), [1144.5, -543.8, 0, '#cfcac0', { g: 2.9, f: '#e2e0da', G: '', U: ['w1:1', 'w1:1'], at: [[.2], [.2]], y: [[.45, .9, 0, 1, '#dedcd6', 1]] }]],
  1277515054: [blank(1128.1, -531.1, '#d4d1c8', { g: 2.6, G: 'D.3:.95#7c8588 D.75:.9#7c8588' }), blank(1130.5, -528, '#d4d1c8'), blank(1132.3, -532.2, '#bdb9ae')],
  1120656129: [[1157.5, -604, 0, STONE, { ...FLATS, G: 'G.18:2.8#3a4043 D.5:1.3#2f3437 G.82:2.8#3a4043', U: ['w1:1', 'w1:1', 'w1:1'], at: [[.5], [.5], [.5]], y: [[.08, .36, 0, 2, '#2f3437', .7], [.64, .92, 0, 2, '#2f3437', .7]] }], blank(1158.4, -594.5, '#a9a296'), [1167.5, -597.5, 0, STONE, { ...FLATS, G: 'W.25:1.4 W.75:1.4', U: ['w3:1.3', 'w3:1.3', 'w3:1.3'] }]]
};
const POLES = [[1123, -527.2, 8.5, 1], [1130.3, -562.8, 8.5, 1], [1140.4, -606.5, 8, 0], [1150.8, -589.8, 8.5, 1]], LINK = [[0, 1], [1, 3], [3, 2]], GABLES = [];
// The two lanes of the car park; rows of cars stand on both sides of each
const LANES = [[1079, -606, 1119, -588], [1073, -628, 1126, -608]], HEDGE = [[1141, -610.5], [1122, -617.5], [1100, -626], [1082, -633.5]], SIDE = [[1143.6, -574.5, 1.5], [1142.9, -571.8, 1.5], [1142.6, -568.6, 1.5], [1133.6, -553.4, .2], [1131.9, -545.6, .2], [1146.2, -587.5, .25]];
const rows = () => LANES.flatMap(([a, b, c, d]) => { const l = Math.hypot(c - a, d - b), t = [(c - a) / l, (d - b) / l], n = [-t[1], t[0]], o = []; for (const s of [-1, 1]) for (let u = 1.5; u < l - 1; u += 2.55) o.push([a + t[0] * u + n[0] * 5.4 * s, b + t[1] * u + n[1] * 5.4 * s, Math.atan2(n[0], n[1]) + (s > 0 ? Math.PI : 0)]); return o; });
export function planAltiboia(W) {
  planTerrace(W, T); GABLES.length = 0;
  for (const [id, x, z, rise, c] of [[1120656126, 1139.8, -556.1, 2, RED], [1120656127, 1138.7, -541.2, 2, '#9b9a94'], [1120656129, 1158.4, -594.5, 3, '#a9a296']]) {
    const b = W.buildings.find(b => b.id === id), r = b.r[0], n = r.length / 2, P = k => [r[(k % n) * 2], r[(k % n) * 2 + 1]]; let i = 0, m = 1e9; for (let k = 0; k < n; k++) { const q = mid(P(k), P(k + 1)), d = Math.hypot(q[0] - x, q[1] - z); if (d < m) { m = d; i = k; } } if (n !== 4) continue;
    const up = rise / (b.k === 'block' ? .36 : .44); b.roof = { v: [...[0, 1, 2, 3].flatMap(k => [...P(i + k), 0]), ...mid(P(i), P(i + 1)), up, ...mid(P(i + 2), P(i + 3)), up], p: [[1, 2, 5, 4], [3, 0, 4, 5]] }; b.flush = k => (k - i + 4) % 2 === 0; GABLES.push([b, P(i + 1), P(i), rise, c], [b, P(i + 3), P(i + 2), rise, c]); }
  const park = (x, z) => x > 1074 && x < 1143 && z > -636 && z < -577; W.trees = W.trees.filter(([x, z]) => !park(x, z) && Math.hypot(x - 1123.5, z + 530.5) > 3); W.barriers = W.barriers.filter(b => !park(b.p[0], b.p[1])); W.city.lamp = W.city.lamp.filter(l => !POLES.some(p => Math.hypot(l[0] - p[0], l[1] - p[1]) < 5));
  for (const [x, z] of [...rows(), ...SIDE]) W.disc(x, z, 1); for (const [x, z] of POLES) W.disc(x, z, .3); for (let i = 1; i < HEDGE.length; i++) for (let t = 0; t < 1; t += .05) W.disc(mix(HEDGE[i - 1][0], HEDGE[i][0], t), mix(HEDGE[i - 1][1], HEDGE[i][1], t), 1);
}
// Paving: asphalt of the car park and its mouth, gravel of the lot west of the lane, scrub on the bank between them
export function altiboiaSurface(fill) { fill([[1116, -513, 1121.5, -513, 1126, -532, 1130, -556, 1133, -578, 1122, -580, 1100, -560, 1100, -537, 1112, -526]], 'gravel'); fill([[1119.3, -512, 1121.6, -512, 1126.5, -532, 1131, -556, 1134.5, -578, 1131, -578, 1126.5, -556, 1122, -532]], 'grass'); fill([[1070, -612, 1078, -599, 1118, -580, 1134, -580, 1138, -592, 1143, -606, 1139, -609, 1120, -616, 1080, -632, 1066, -634]], 'asphalt'); fill([[1141.5, -577, 1147, -577, 1145, -565, 1139.5, -565]], 'gravel'); }
export function altiboia(B, K, W, c) {
  terrace(B, K, W, c, T); const R = random(656), g = (x, z) => W.ground(x, z), BLACK = lin('#26292a'), SCRUB = ['#8fa35a', '#a2ad5f', '#7e9650', '#b3aa66'].map(h => lin(h)), HEDGES = ['#5f7f48', '#54743f', '#6a8a50'].map(h => lin(h));
  for (const [b, p, q, rise, col] of GABLES) { const f = Frame.wall(B, ...p, ...q, b.y + b.h), l = f.length; B.poly('plaster', [f.p(0, -.05, 0), f.p(l, -.05, 0), f.p(l / 2, rise, 0)], [[0, 0], [l, 0], [l / 2, rise]], lin(col), f.n); }
  for (let i = 1; i < HEDGE.length; i++) { const [a, b] = [HEDGE[i - 1], HEDGE[i]], f = Frame.wall(B, ...b, ...a, 0), l = f.length, y = Math.min(g(...a), g(...b)) - .3; f.box('leaf', -.3, y, -2.2, l + .3, y + 6, -.3, lin('#3f5a30'), 'b'); for (let u = .4; u < l; u += .95) for (const v of [0, 1.7, 3.4]) { const p = f.p(u + R() * .3, 0, -.75); evergreen(B, p[0], y + v, p[2], .95, 2.7 + R() * .25, HEDGES[R() * 3 | 0]); } }
  for (let z = -576; z < -513; z += 1.15) { const t = (z + 576) / 63, x = mix(1132.5, 1120.3, t) + (R() - .5) * 1.6; evergreen(B, x, g(x, z) - .2, z, .6 + R() * .6, 1 + R() * 1.1, SCRUB[R() * 4 | 0]); } evergreen(B, 1123.8, g(1123.8, -532) - .2, -532, 1.5, 6.5, lin('#8fa04e'));
  for (const [x, z, a] of [...rows(), ...SIDE]) if (R() < .88) car(B, x, z, a + (R() < .25 ? Math.PI : 0), R, W);
  for (const [x, z, h, lamp] of POLES) { const f = new Frame(B, [x, g(x, z), z], [1, 0, 0], [0, 0, 1]); K.rod(f, [0, -.3, 0], [.1, h, 0], .12, 'wood', 8, lin('#55504a')); if (lamp) { K.rod(f, [0, h - .7, 0], [-1, h - .45, 0], .03, 'metal', 6, lin('#9a9d9c')); f.box('paint', -1.6, h - .52, -.11, -.9, h - .42, .11, lin('#3a3d3f'), ''); } }
  for (const [i, j] of LINK) for (const k of [.25, .5]) { const [p, q] = [POLES[i], POLES[j]], a = [p[0], g(p[0], p[1]) + p[2] - k, p[1]], b = [q[0], g(q[0], q[1]) + q[2] - k, q[1]], f = new Frame(B, [0, 0, 0], [1, 0, 0], [0, 0, 1]), s = Math.hypot(a[0] - b[0], a[2] - b[2]) * .02, P = t => [mix(a[0], b[0], t), mix(a[1], b[1], t) - s * 4 * t * (1 - t), mix(a[2], b[2], t)]; for (let m = 0; m < 8; m++) K.rod(f, P(m / 8), P((m + 1) / 8), .013, 'iron', 4, BLACK); }
}
