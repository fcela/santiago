// Rúa de Pamplona in As Fontiñas, from pictures taken from cars in 2021, 2022 and 2026 (Mapillary) and the aerial picture of the IGN: the long building clad in grey stone with white panels,
// the low concrete volume at its west end, the two blocks with upright strips of pale panels and dark windows between this street and the avenue, the sunken yard behind them with its railing,
// the passage with stairs between both, the civic centre and the gabled house at the bend. Rows in the format of terrace.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { car } from './cars.js';
import { hedge } from './dressing.js';
import { railing, random } from './houses.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, mix = (a, b, t) => a + (b - a) * t, ease = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }, times = (n, v) => Array(n).fill(v);
const CLAD = '#aeada7', WHITE = '#deddd8', CONCRETE = '#c6c5bf', PALE = '#c9c8c3', DARK = '#33312f', CREAM = '#d8d6bd', ALU = '#55595b', blank = (x, z, c, o = {}) => [x, z, 0, c, { g: 3, G: '', U: [], ...o }];
const T = {
  // Long building: recessed entrances, a white panel two storeys high with a slit window, five floors above; left is west
  610774230: [[1147.6, -424.9, 21.6, CLAD, { g: 7.6, m: 'fine', gc: CLAD, gm: 'fine', G: 'O.125:1.7#4b4c4a O.6:1.6#4b4c4a O.9:5.4#6f6e69', U: times(5, 'w12:1.45'), at: times(5, [.05, .12, .2, .3, .37, .45, .55, .62, .7, .79, .87, .95]), t: CLAD, f: ALU, a: [[.17, .56, .3, 7.5, WHITE], [.97, 1, 0, 7.5, WHITE]] }],
    [1167.2, -423.9, 0, CLAD, { g: 7.6, m: 'fine', gc: CLAD, gm: 'fine', G: '', U: times(5, 'w4:1.2'), t: CLAD, f: ALU, a: [[0, 1, 0, 7.5, WHITE]] }], [1153, -437.5, 0, CLAD, { g: 4.6, m: 'fine', gc: CLAD, gm: 'fine', G: '', U: times(5, 'w11:1.45'), t: CLAD, f: ALU }], [1133.3, -438.4, 0, CLAD, { g: 7.6, m: 'fine', gc: CLAD, gm: 'fine', G: '', U: times(5, 'w3:1.2'), t: CLAD, f: ALU }]],
  1105831503: [[1122.8, -435.6, 5.6, CONCRETE, { g: 5.5, G: 'D.9:1#b9b8b2', U: [] }], blank(1117.5, -445.1, CONCRETE), blank(1127.9, -447.9, CONCRETE)],
  187718952: [[1091.3, -433.6, 11.2, CREAM, { g: 3.1, t: '#b9b59c', f: '#dcdcd6', G: 'W.2:.95 W.5:.95 W.8:.95', U: ['w3:.95'] }], blank(1091.8, -426.2, CREAM), [1084.6, -424.9, 0, CREAM, { g: 3.1, t: '#b9b59c', G: 'D.5:1.1#4a4038 W.2:1 W.8:1', U: ['w3:1'] }], blank(1084.2, -432.2, CREAM)],
  // Civic centre: stone panels, long glazed openings
  103478968: [[1177.1, -392, 10.4, CLAD, { g: 4.4, m: 'fine', gc: CLAD, gm: 'fine', G: 'F.3:5.2#56635a F.72:6.4#56635a', U: ['w3:4.6'], t: CLAD, f: ALU }], [1182.2, -377.8, 0, CLAD, { g: 4.4, m: 'fine', gc: CLAD, gm: 'fine', G: 'F.2:4#56635a D.55:1.1#8b8c88 D.8:1.1#8b8c88', U: ['w3:3.6'], t: CLAD, f: ALU }], [1168.2, -371.9, 0, CLAD, { g: 4.4, m: 'fine', gc: CLAD, gm: 'fine', G: 'F.2:4.4#3f4a47 F.5:4.4#3f4a47 F.8:4.4#3f4a47', U: ['w3:4.6'], t: CLAD, f: ALU }], [1163.2, -386.1, 0, CLAD, { g: 4.4, m: 'fine', gc: CLAD, gm: 'fine', G: '', U: ['w2:3'], t: CLAD, f: ALU }]]
};
// The two strip-fronted blocks: id, height of the eaves above the avenue, walls [from, to, outward side], all corners in map order
const TWINS = [{ id: 610774231, yard: 13.6, c: [[1094.8, -420.4], [1088.7, -405.6], [1116.5, -394.1], [1122.7, -408.9]] }, { id: 610774232, yard: 11.9, c: [[1129.2, -405.8], [1123.1, -391.4], [1149.8, -380.1], [1155.9, -394.5]] }];
// Edge of the sunken yards along the pavement of the street, and the passage between the blocks [head, foot, width]
const YARDS = [[[1099.2, -426.9], [1126.3, -415.6]], [[1131.6, -413.6], [1159.6, -402]]], PASS = [[1128.6, -415.4], [1119.9, -393], 5.2];
const local = ([[ax, az], [bx, bz]], x, z) => { const l = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / l, dz = (bz - az) / l; return [(x - ax) * dx + (z - az) * dz, (x - ax) * -dz + (z - az) * dx, l]; };
export function pamplonaSurface(fill) {
  fill([[1096, -430.5, 1101, -431.2, 1162, -405.8, 1186, -395.8, 1186.8, -389, 1160, -400.6, 1157, -400, 1131, -411, 1126, -413.5, 1099, -425]], 'slab');
  fill([[1115, -438.4, 1116.6, -441, 1164, -420, 1175, -415, 1175.5, -409.6, 1164, -414.6, 1142, -424.3]], 'slab');
  for (const [a, b] of YARDS) fill([[...a, ...b, b[0] - 3.3, b[1] + 8, a[0] - 3.3, a[1] + 8]], 'concrete');
  fill([[1126.2, -416.2, 1131.4, -414, 1122.4, -392, 1117.4, -394]], 'slab');
}
export function planPamplona(W) {
  planTerrace(W, T); for (const id of [610774230, 1105831503, 103478968]) W.buildings.find(b => b.id === id).roof = null;
  for (const { id } of TWINS) { const b = W.buildings.find(b => b.id === id); b.skip = () => true; b.done = b.fit = 1; b.flush = () => false; b.h = 20.4; }
  const near = (x, z) => x > 1097 && x < 1160 && z > -427 && z < -393; W.trees = W.trees.filter(([x, z]) => !(near(x, z) && (local(YARDS[0], x, z)[1] > 0 || local(YARDS[1], x, z)[1] > 0)));
  YARDS.forEach((l, i) => { W.cuts.push({ fine: 8, b: [1094, -429, 1162, -392], f: (x, z, h) => { const [u, v, L] = local(l, x, z); return u < 0 || u > L || v < -.85 || v > 13 ? h : Math.min(h, 250 + TWINS[i].yard); } }); for (let k = 0; k <= 80; k++) W.disc(mix(l[0][0], l[1][0], k / 80), mix(l[0][1], l[1][1], k / 80), .3); });
  W.cuts.push({ fine: 8, b: [1114, -418, 1134, -390], f: (x, z, h) => { const [u, v, L] = local(PASS, x, z); if (Math.abs(v) > PASS[2] / 2 || u < -.5 || u > L + 1) return h; return mix(W.survey(...PASS[0]), W.survey(...PASS[1]), Math.max(0, Math.min(1, (u - 5) / (L - 7)))) - .08; } });
}
// Wall of pale panels with dark upright strips of windows. o: [foot above y, floors, strips, glazed bays [from, to, first floor], height of the closed base]
function strips(B, K, a, b, y, H, { base = 0, n, bays = [], white = 0 }) {
  const f = Frame.wall(B, ...a, ...b, y), L = f.length, P = lin(PALE, .5), D = lin(DARK), M = lin('#25282a'), rows = Math.round((H - base) / 2.95), F = (H - base) / rows; f.rect('fine', 0, -4, L, H, 0, P); if (base) f.rect('plaster', 0, -4, L, base - .25, .03, lin(WHITE, .5)), f.box('fine', 0, base - .25, 0, L, base - .05, .1, P, 'b');
  const inBay = u => bays.some(([s, t]) => u > s * L - .9 && u < t * L + .9), pitch = L / n;
  for (let i = 0; i < n; i++) { const u = pitch * (i + .5), w = pitch * .22; if (inBay(u)) continue; f.box('paint', u - w, base, 0, u + w, H - .1, .04, D, 'b'); for (let r = 0; r < rows; r++) { const v = base + r * F; f.rect('pane', u - w + .07, v + .95, u + w - .07, v + 2.35, .06, lin('#39434a')); for (const q of [-w + .03, w - .03, (i + r) % 3 ? 0 : 9]) if (q < 9) f.box('paint', u + q - .03, v + .9, .04, u + q + .03, v + 2.4, .1, M, ''); for (const q of [.9, 2.35]) f.box('paint', u - w, v + q, .04, u + w, v + q + .06, .1, M, 'b'); if ((i * 5 + r * 3) % 7 < 2) f.rect('paint', u - w + .07, v + 1.5, u + w - .07, v + 2.35, .07, lin('#c9c9c4')); } }
  // Joints between the panels
  for (let r = 0; r <= rows; r++) f.box('paint', 0, base + r * F - .015, 0, L, base + r * F + .015, .012, lin('#8f8e89'), 'b');
  for (const [s, t, first] of bays) { const u0 = s * L, u1 = t * L, v0 = base + first * F, k = Math.max(2, Math.round((u1 - u0) / .95)); f.box('pane', u0, v0, 0, u1, H - .15, .6, lin('#4a565c'), 'b'); for (let i = 0; i <= k; i++) { const u = mix(u0, u1, i / k); f.box('paint', u - .035, v0, .6, u + .035, H - .15, .66, M, ''); } for (let r = first; r <= rows; r++) for (const q of r < rows ? [0, .9] : [-.15]) f.box('paint', u0 - .02, base + r * F + q - .05, .55, u1 + .02, base + r * F + q + .07, .67, M, ''); }
  return f;
}
export function pamplonaTwins(B, K, W, c) {
  const RAIL = lin('#8d9293'), ROCK = lin('#9a9384', .4), STEP = lin('#a9a59b'), g = (x, z) => W.ground(x, z);
  for (const t of TWINS) { const b = W.buildings.find(b => b.id === t.id), H = b.h, y = b.y, [nw, sw, se, ne] = t.c;
    strips(B, K, sw, se, y, H, { base: 5.6, n: 11, bays: [[0, .1, 0], [.44, .56, 0], [.9, 1, 0]] }); strips(B, K, ne, nw, y, H, { base: 0, n: 13, bays: [[0, .09, 1], [.3, .4, 4], [.6, .7, 4], [.91, 1, 1]] });
    strips(B, K, nw, sw, y, H, { base: 5.6, n: 6, bays: [[.82, 1, 0]] }); strips(B, K, se, ne, y, H, { base: 5.6, n: 6, bays: [[0, .18, 0]] }); }
  YARDS.forEach((l, i) => { const n = 14, lo = 250 + TWINS[i].yard - .3, s = Frame.wall(B, ...l[0], ...l[1], 0), top = u => g(s.p(u, 0, -1.3)[0], s.p(u, 0, -1.3)[2]) + .12;
    for (let k = 0; k < n; k++) { const u0 = s.length * k / n, u1 = s.length * (k + 1) / n, a = top(u0), b = top(u1), q = [0, 1, 0]; B.quad('rubble', s.p(u0, lo, 0), s.p(u1, lo, 0), s.p(u1, b, 0), s.p(u0, a, 0), u0, lo, u1, b, ROCK); B.quad('fine', s.p(u0, a, 0), s.p(u1, b, 0), s.p(u1, b, -1.05), s.p(u0, a, -1.05), u0, 0, u1, 1, lin('#a5a29a', .4), q); B.quad('fine', s.p(u1, b - .5, -1.05), s.p(u0, a - .5, -1.05), s.p(u0, a, -1.05), s.p(u1, b, -1.05), u0, 0, u1, .5, lin('#a5a29a', .4));
      for (const e of [.1, 1.05]) K.rod(s, [u0, a + e, -.12], [u1, b + e, -.12], .022, 'iron', 6, RAIL); for (let m = 0; m < 15; m++) { const u = mix(u0, u1, m / 15), v = mix(a, b, m / 15); s.box('iron', u - .01, v, -.13, u + .01, v + 1.05, -.11, RAIL, ''); } } });
  { // Passage: flat head, then flights down to the avenue between low walls
    const f = Frame.wall(B, ...PASS[0], ...PASS[1], 0), L = f.length, hi = W.survey(...PASS[0]), lo = W.survey(...PASS[1]), w = PASS[2] / 2, n = Math.round((hi - lo) / .165); for (let i = 0; i < n; i++) { const a = mix(5, L - 2, i / n), b = mix(5, L - 2, (i + 1) / n), v = mix(hi, lo, (i + .5) / n); f.box('slabs', a - .03, v - 2.5, -w, b, v, w, STEP, 'b'); }
    for (const s of [-1, 1]) { const m = 26; for (let i = 0; i < m; i++) { const a = L * i / m, b = L * (i + 1) / m, v = mix(hi, lo, Math.max(0, Math.min(1, (a - 5) / (L - 7)))) + .35; f.box('rubble', a, v - 6, s * w - .15, b, v, s * w + .15, ROCK, ''); railing(f, a, b, v, s * w - .01, s * w + .01, .95, RAIL); } } }
  // Hedge of red-leaved photinia before the white base on the avenue
  for (const t of TWINS) { const [, sw, se] = t.c, f = Frame.wall(B, ...sw, ...se, 0), m = 7; for (let i = 0; i < m; i++) { const u0 = 1 + (f.length - 2) * i / m, u1 = 1 + (f.length - 2) * (i + 1) / m; if (i === 3) continue; const p = f.p((u0 + u1) / 2, 0, 1.4), h = new Frame(B, f.p(u0, g(p[0], p[2]), 1.4), f.t, f.n); hedge(h, u1 - u0, -.2, 1.05, .5, lin('#c4574a')); } }
}
// Cars stand along both kerbs in every picture: [from, to] of each row
const KERBS = [[[1139.5, -424.2], [1156, -417.6]], [[1165, -413.6], [1181.5, -406.6]], [[1111.5, -427.2], [1127, -421]], [[1136.5, -416.9], [1162, -405.4]], [[1162.5, -405.1], [1183, -396.3]]];
export function pamplona(B, K, W, c) {
  const R = random(1145); for (const [p, q] of KERBS) { const L = Math.hypot(q[0] - p[0], q[1] - p[1]), a = Math.atan2(q[0] - p[0], q[1] - p[1]); for (let u = 2.4; u < L - 2; u += 5.3) if (R() < .85) car(B, mix(p[0], q[0], u / L), mix(p[1], q[1], u / L), a, R, W); }
  terrace(B, K, W, c, T);
  { // Drain pipes and the long slit windows of the lower part, the panel sunk in the concrete volume
    const f = Frame.wall(B, 1130.7, -432.2, 1164.4, -417.5, W.ground(1164.4, -417.2)), L = f.length, PIPE = lin('#a9adae'); for (const s of [.165, .57, .69, .965]) K.rod(f, [s * L, .2, .09], [s * L, 21.2, .09], .055, 'paint', 8, PIPE);
    for (const [s, v, w] of [[.5, 4.7, 3.2], [.66, 4.5, 1.9], [.76, 4.5, 1.9], [.07, 5.6, 1.8]]) { f.box('paint', s * L - w / 2, v, 0, s * L + w / 2, v + .75, .03, lin('#5b5d5c'), ''); f.rect('pane', s * L - w / 2 + .08, v + .08, s * L + w / 2 - .08, v + .67, .04, lin('#2c3336')); }
    const q = Frame.wall(B, 1115, -439, 1130.7, -432.2, W.ground(1122.5, -434.8)); q.box('fine', 5.6, 2.9, 0, 9.6, 4.5, .02, lin('#b4b3ad'), ''); q.box('paint', 5.6, 4.46, .02, 9.6, 4.5, .05, lin('#8f8e89'), ''); q.box('fine', -.1, 5.05, -.1, q.length, 5.2, .06, lin('#a8a7a1'), ''); }
}
