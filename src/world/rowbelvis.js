// Houses behind the square of San Pedro (Ruela das Fontiñas) and in Rúa de Belvís, from street pictures of November 2017 and September 2024 on Mapillary.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { H } from './chapels.js';
import { random, wall } from './houses.js';
import { lantern } from './palaces.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = .3) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const GAL = '#ebebe6', WHITE = '#dcdcd8', DARK = '#26292b', BASE = '#8d8779', TIN = '#c9ccca', PALE = '#c6ced6', FLAKED = '#dbd8d0';
const pale = (x, z, G, U, at) => [x, z, 0, PALE, { g: 2.9, G, U, at, t: PALE, f: DARK, p: [1.05, '#a3927a', 'fine'] }];
const T = {
  // House with a hairdresser's on the ground floor; its sides are clad in corrugated sheet
  97262937: [
    [609.8, -45.9, 0, WHITE, { g: 3.5, G: 'S.15:2.6#26292b R.4:1.3#6b5a4a d.56:1#e6e5e0 d.7:1#e6e5e0 d.88:1.6#e6e5e0', U: ['w4:1.25', 'w4:1.15'], t: 's', f: GAL, p: [.5, BASE, 'fine'], n: [[.03, .27, 2.6, 3.2, '#a09a8f'], [.34, .46, 2.55, 3.1, '#a09a8f']] }],
    [615.6, -43.5, 0, TIN, { G: '', U: ['0', '0'] }],
    [602.4, -40.5, 0, TIN, { G: '', U: ['w1:.9', '0'], at: [[.12]], f: GAL }]],
  // Cream house with granite frames down to the doors
  97262949: [618.4, -41.6, 5.9, '#d6cda9', { g: 2.8, G: 'D.42:1.1#3a2422 D.86:1#3a2422', U: ['w2:.95'], at: [[.2, .63]], t: 's', f: '#3f2623' }],
  97262942: [
    [628.3, -47.3, 0, WHITE, { g: 2.7, G: 'B.1:.95#26292b B.36:.95#26292b B.62:.95#26292b B.88:.95#26292b', U: ['w4:1.05'], t: 's', f: GAL, p: [.45, BASE, 'fine'] }],
    [622.6, -44.3, 0, WHITE, { g: 2.7, G: '', U: ['w2:.95'], at: [[.3, .75]], t: 's', f: GAL, p: [.45, BASE, 'fine'] }]],
  // Ground floor faced with irregular flat stones
  97405071: [
    [602.3, -50.7, 0, WHITE, { g: 3, gm: 'rubble', gc: '#aea090', G: 'D.08:.8#1f3a30 G.47:2.5#1f3a30 D.9:.95#1f3a30', U: ['w4:.95'], t: WHITE, f: GAL }],
    [600.5, -54.6, 0, WHITE, { g: 3, gm: 'rubble', gc: '#aea090', G: '', U: ['0'] }],
    [600.4, -45.8, 0, WHITE, { g: 3, gm: 'rubble', gc: '#aea090', G: '', U: ['w1:.9'], t: WHITE, f: GAL }]],
  97404950: [599.2, -40.3, 0, '#c9cbca', { g: 3.2, G: 'D.86:1.1#1f3a30', U: ['0'], t: 's', p: [1.1, '#77746e', 'plaster'], a: [[0, 1, 3.1, 3.3, '#85827b']] }],
  97404980: [593.6, -18, 0, '#d9dee4', { g: 3.4, G: 'W.24:.65#8c8d8b W.46:.8#8c8d8b D.8:1.35#dcdcd6', U: ['w3:.8', 'w3:.8'], t: '#cfc4ab', f: '#8c8d8b', p: [1.05, '#cfc4ab', 'plaster'] }],
  // Rúa de Belvís, opposite the raised pavement
  99004034: [680.9, 59.3, 0, '#cfcec7', { g: 3.4, G: 'B.18:1#1f5a4c D.52:1#1f5a4c B.82:1#1f5a4c', U: ['w3:1.05', 'w3:1'], t: '#b4b0a5', f: GAL, p: [.7, '#aeaba2', 'plaster'], a: [[0, 1, 3.32, 3.5, '#a39f94']] }],
  1271203876: [683.3, 67.5, 0, '#e2e2de', { g: 3.4, G: 'D.13:1.05#33373a S.6:3.3#8b8896', U: ['w3:.95', 'w3:.95'], at: [[.22, .62, .77], [.22, .62, .77]], t: '#b9b9b5', f: '#3a2c28' }],
  1271203877: [685.5, 74.6, 0, '#d2d0c6', { g: 3.4, G: 'D.13:1.05#33373a R.6:2.6#7f8b79', U: ['w3:.95', 'w3:.95'], at: [[.22, .62, .77], [.22, .62, .77]], t: '#b5b2a6', f: '#3a2c28' }],
  99004035: [688.3, 84.1, 0, '#d8d7d0', { g: 3.3, G: 'R.1:1.5#8a4236 D.27:1#33373a W.45:1#33373a D.65:1#4a3a2c W.87:1#33373a', U: ['w5:.95', 'w5:.95'], t: '#b5b2a6', f: '#3a3634' }],
  99004055: [691, 93.8, 0, WHITE, { g: 3.1, G: 'D.25:1#4a3a2c W.7:1#33373a', U: ['w2:.95'], t: 's', f: GAL }],
  // House at the fork: old white paint, granite corners, tall windows with rails over barred ones
  97262917: [
    [679.6, 88.9, 6.5, FLAKED, { g: 2.7, G: 'B.3:1#ebebe6 B.76:1#ebebe6', U: ['r2:1.05'], at: [[.3, .76]], t: 's', f: GAL }],
    [676.5, 94.1, 0, FLAKED, { g: 2.7, G: 'B.1:.9#ebebe6 D.36:1.1#a9b4bb W.62:.9#ebebe6 D.87:1.1#a9b4bb', U: ['r4:.95'], t: 's', f: GAL }],
    [683.7, 91.6, 0, FLAKED, { g: 2.7, G: '', U: ['r1:.95'], at: [[.8]], t: 's', f: GAL }]],
  // Low rubble building between the school and the chapel of Santo Antoniño
  97262962: [670.7, 83.5, 3.1, '#a09c94', { g: 3.1, m: 'rubble', G: 'B.12:.8#26292b D.34:1#4a3a2c B.56:.8#26292b B.8:.8#26292b B.93:.8#26292b', U: [], t: 's', f: GAL }],
  // Three houses alike, pale blue over a granite base
  1230666668: pale(667.6, 161.3, 'W.5:1.5#26292b', ['w1:1.1'], [[.5]]),
  1230666666: pale(667, 166.8, 'W.22:.7#26292b D.6:1#1f2224', ['w2:.85'], [[.22, .62]]),
  1230666667: pale(666.4, 172.4, 'W.22:.7#26292b D.6:1#1f2224', ['w2:.85'], [[.22, .62]])
};
// Corner beside the old school: a rubble wall closes a stepped passage, with a metal gate towards the street; stone ledges, a small tree and two bins stand before it
const TURN = [671.3, 50.2], SCHOOL = [672, 53.9], BACK = [666.1, 49.6], TOP = 2.8, BINS = [[667.9, 45.6, '#2f6e3a'], [667.9, 43.9, '#2b5688']];
// River cobbles between the pavements, from the school down to the fork
export const belvisCobbles = [674.3, 56, 679, 56, 683.2, 71, 687.5, 86, 684, 88, 676.3, 88, 672.6, 88, 673.2, 75];
export function planRowBelvis(W) {
  planTerrace(W, T); W.barriers = W.barriers.filter(b => !b.p.some((v, i) => i % 2 === 0 && Math.hypot(v - TURN[0], b.p[i + 1] - TURN[1]) < .3));
  for (const [a, b] of [[SCHOOL, TURN], [TURN, BACK]]) for (let i = 0; i <= 12; i++) W.disc(a[0] + (b[0] - a[0]) * i / 12, a[1] + (b[1] - a[1]) * i / 12, .3);
  for (const [x, z] of BINS) W.disc(x, z, .6); W.trees.push([669, 47.6, 4, 0]);
}
function corner(B, K, W, c) {
  const y = W.ground(672.6, 51), STONES = lin('#98948c', .7), e = Frame.wall(B, ...SCHOOL, ...TURN, y), n = Frame.wall(B, ...TURN, ...BACK, y), gate = H(1.75, 0, 1.6, 2.3), D = .4;
  wall(e, 'rubble', 0, e.length, -1, TOP, [gate], STONES, { depth: .25 }); wall(n, 'rubble', 0, n.length, -1, TOP, [], STONES); e.box('metal', gate.u, 0, -.24, gate.u + gate.w, gate.h, -.18, lin('#23282b'), ''); for (let i = 1; i < 12; i++) e.box('metal', gate.u, i * .19, -.18, gate.u + gate.w, i * .19 + .03, -.16, lin('#2f3639'), '');
  e.box('trim', gate.u - .2, gate.h, 0, gate.u + gate.w + .2, gate.h + .25, .04, c, ''); for (const s of [gate.u - .22, gate.u + gate.w]) e.box('trim', s, -.5, 0, s + .22, gate.h, .04, c, '');
  for (const f of [e, n]) { f.box('rubble', 0, TOP, -D, f.length, TOP + .1, .05, STONES, ''); const q = f.shift(f.length, 0, -D).turn(Math.PI); q.rect('rubble', 0, -1, f.length, TOP, 0, STONES); }
  const stone = lin('#8f897e'); n.box('trim', .5, -.5, 1.9, 3.6, .42, 2.35, stone, ''); n.box('trim', .5, -.5, .1, .95, .42, 1.9, stone, ''); n.box('trim', 3.15, -.5, .1, 3.6, .42, 1.9, stone, '');
  for (const [x, z, h] of BINS) { const f = Frame.wall(B, x, z + .5, x, z - .5, W.ground(x, z)), k = lin(h), P = Array.from({ length: 9 }, (_, i) => [-.42 * Math.cos(i * Math.PI / 8), .95 + .34 * Math.sin(i * Math.PI / 8)]); f.box('paint', 0, .06, -.42, 1, .95, .42, k, ''); for (let i = 1; i < P.length; i++) { const [a, b] = [P[i - 1], P[i]], m = (i - .5) * Math.PI / 8, nn = f.n.map((v, j) => -v * Math.cos(m) + (j === 1 ? Math.sin(m) : 0)); B.quad('paint', f.p(1, a[1], a[0]), f.p(0, a[1], a[0]), f.p(0, b[1], b[0]), f.p(1, b[1], b[0]), 0, 0, 1, .2, k, nn); } for (const u of [0, 1]) { const Q = u ? P.slice().reverse() : P; B.poly('paint', Q.map(([w, v]) => f.p(u, v, w)), Q, k, f.t.map(v => u ? v : -v)); } }
  const s = Frame.wall(B, 671.09, 74.47, 672.02, 53.94, y); lantern(s, K, s.length - .5, 3.7); const w = Frame.wall(B, 676.66, 88.87, 676.24, 99.32, W.ground(676, 90)); lantern(w, K, 5.6, 3.3);
  // Bare patches on the fork house where the paint has come off
  const R = random(97262917), north = Frame.wall(B, 682.49, 88.92, 676.66, 88.87, W.ground(679.6, 87.5)), bare = [lin('#c2bcb0', .5), lin('#cbc6bb', .5), lin('#b2aca1', .5)];
  for (const [f, us] of [[north, [.35, .6, 2.55, 2.8, 3.1, 3.3, 3.05, 5.3, 5.5, 2.9, 5.2, .45]], [w, [1.6, 3, 4.6, 6.8, 7.6, 9.4]]]) for (const u of us) { const v = .5 + R() * 5.2, a = .12 + R() * .2, b = .2 + R() * .45, P = Array.from({ length: 11 }, (_, i) => { const t = i / 11 * 2 * Math.PI, k = .55 + R() * .6; return [Math.min(f.length - .4, Math.max(.4, u + Math.cos(t) * a * k)), v + Math.sin(t) * b * k]; }); B.poly('plaster', P.map(([x, h]) => f.p(x, h, .012)), P, bare[R() * 3 | 0], f.n); }
}
export function rowBelvis(B, K, W, c) {
  terrace(B, K, W, c, T); corner(B, K, W, c);
  // Two small square windows between the large ones of the cream house, and the granite slabs under these
  const b = W.buildings.find(b => b.id === 97262949); if (!b) return; const [x0, z0, x1, z1] = [621.1, -41.4, 615.8, -41.8], y = Math.min(W.ground(x0, z0), W.ground(x1, z1)), f = Frame.wall(B, x0, z0, x1, z1, y), L = f.length, stone = lin('#8d8779');
  for (const u of [.42, .9]) { const m = Math.min(L - .4, u * L); f.box('trim', m - .27, 3.9, 0, m + .27, 4.45, .03, stone, ''); f.rect('glass', m - .15, 4.02, m + .15, 4.33, .035, [1, 1, 1, .3]); }
}
