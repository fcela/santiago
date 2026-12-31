// West side of Avenida de Lugo between Rúa de Triacastela and Rúa de Concheiros: blocks of flats of the 1960s to 1980s over workshops and shops.
// Fronts from a drive of February 2019 on Mapillary that looks straight at them every seven metres; number of floors, eaves and attics from a winter drive of 2024. Shop signs are drawn as plain plates.
// Format of the table in terrace.js; viewers on the avenue see the south end of each front on the left.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { planTerrace, terrace } from './terrace.js';
const GAL = '#e6e6e1', WHITE = '#d9d9d5', DARK = '#2b2e30', HALL = '#3a3c3c', RED = '#b3303a';
const lin = (h, a = .2) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, times = (n, v) => Array(n).fill(v);
// Pieces of a coloured band left between windows centred at the given shares of a front L metres long, on floors i0 to i1
const between = (at, wide, L, i0, i1, tone, lo = .25, hi = .61) => { const h = (wide / 2 + .16) / L, cut = [-h, ...at, 1 + h]; return cut.slice(1).map((u, i) => [cut[i] + h, u - h, i0, i1, tone, lo, hi, 'plaster', .012]).filter(([a, b]) => b > a); };
// White fronts with pale blue panels between the windows and a ledge at each floor, two plots of one block
const panels = (x, z, L, at, G) => [x, z, 16.8, '#cfcfca', { g: 4.2, gc: '#93866f', gm: 'fine', G, U: times(4, `w${at.length}:1.45`), at: times(4, at), f: GAL, e: [...between(at, 1.45, L, 0, 3, '#bcc4cd'), [0, 1, 0, 3, '#dadad6', -.03, .03, 'plaster', .1]] }];
// Long block at the south end: metres measured from its north end
const LONG = 66.05, far = m => 1 - m / LONG, bay = (a, b) => [far(b), far(a), 1, 4, GAL, .95], LOW = [1.9, 4.3, 7, 11.7, 14.5, 16.9, 21, 25.5, 32, 37.5, 41, 45, 49.5, 54, 58, 62.5], HIGH = [1.9, 4.3, 14.5, 16.9, 25.5, 37.5, 45, 54, 62.5], RAILED = [41, 58];
const bays = [...HIGH.map(m => ['w', m]), ...RAILED.map(m => ['b', m])].sort((a, b) => b[1] - a[1]);
const T = {
  99013097: [984.9, -204.7, 17.3, '#d9bda3', { g: 4.8, j: .7, gc: '#b1aea6', G: 'S.08:1.7#6d7174 D.22:1#2b2e30 S.43:3#2b2e30 S.72:3.2#2b2e30 D.92:1#2b2e30', U: times(4, 'w5:1.55'), at: times(4, [.08, .24, .43, .64, .87]), f: GAL }],
  99013052: [986.1, -189.6, 17.6, '#9c8c7f', { g: 4.6, j: .5, gc: '#b5b2aa', G: 'W.1:2.4#30545c G.4:3.4#a9b4c0 G.65:2.5#e0e0db D.86:1.2#2b2e30', U: ['wwq:1.95', 'w2:1.95', 'w2:1.95', 'w2:1.95', 'qww:1.95'], at: [[.4, .61, .885], [.4, .61], [.4, .61], [.4, .61], [.12, .4, .61]], t: '#d9d8d2', f: GAL, y: [[.015, .235, 0, 3, GAL, .12], [.78, .985, 1, 4, GAL, .12]], e: [.4, .61].flatMap(u => [[u - .065, u + .065, 0, 4, '#83878e', 0, .2, 'plaster', .012], [u - .065, u + .065, 0, 3, '#83878e', .66, 1, 'plaster', .012]]) }],
  99013115: [987.3, -175.4, 17.8, '#d8d3bd', { g: 4.4, j: .5, gc: '#cfcec8', G: `O.22:3.5${HALL} D.53:1.3${DARK} O.8:3.4${HALL}`, U: times(5, 'w5:1.45'), at: times(5, [.14, .29, .5, .7, .86]), f: GAL, n: [[.67, .93, 2.75, 3.3, '#dcd8d2'], [.67, .93, 3.35, 3.9, RED]] }],
  99013087: [988.3, -161.8, 17.8, '#b5a79a', { g: 4.2, gc: '#262a32', G: `S.2:3#4a5058 D.46:1.1${DARK} O.79:3.9${HALL}`, U: times(5, 'w4:1.55'), at: times(5, [.14, .37, .6, .845]), t: '#8c7f71', f: GAL, n: [[.08, .52, 2.85, 3.8, RED]], e: [[0, 1, 0, 4, '#8c8175', .17, .185, 'plaster', .02]] }],
  99013168: panels(989.1, -150.6, 8.7, [.24, .53, .79], 'R.3:3.4#74777a d.82:1.3#e4e4de'),
  99013072: panels(989.8, -142.4, 7.8, [.25, .54, .85], 'D.17:1.2#e4e4de G.68:3.3#d5d5d0'),
  99013083: [990.7, -129.2, 17.2, '#cbc5ae', { g: 4.5, gc: '#c3c8cd', G: `S.11:2.3#35503f O.36:4.2${HALL} D.56:1.3#c9cdcd O.79:4.4${HALL}`, U: ['qwwww:1.6', ...times(3, 'w4:1.6')], at: [[.09, .265, .415, .56, .71], ...times(3, [.265, .415, .56, .71])], f: GAL, y: [[.01, .17, 1, 3, GAL, .1], [.82, .985, 0, 3, GAL, .1]], n: [[0, .22, 3.1, 4, '#e2e1dd'], [.34, .72, 3.1, 4, '#e2e1dd'], [.84, 1, 3.1, 4, '#e2e1dd'], ...[[.22, .34], [.72, .84]].flatMap(([a, b]) => [[a, b, 3.1, 3.35, '#e2e1dd'], [a, b, 3.35, 3.75, RED], [a, b, 3.75, 4, '#e2e1dd']])], a: [[.232, .243, 0, 3.6, RED], [.477, .488, 0, 3.6, RED], [.655, .666, 0, 3.4, RED], [.914, .925, 0, 3.4, RED]] }],
  // The top floor is a glazed gallery
  99013136: [991.7, -115.7, 18.8, '#c3c8cf', { g: 4.2, gc: '#b3a48f', G: 'D.3:1.2#e4e4de R.72:2.8#8b9298', U: [...times(4, 'w2:1.25'), '0'], at: times(4, [.61, .83]), f: GAL, y: [[.06, .42, 0, 3, '#55585a', .05], [.01, .99, 4, 4, GAL, .05]], e: between([.24, .61, .83], 1.25, 8.6, 0, 3, '#c0ae98').slice(1) }],
  99013225: [992.6, -103.8, 17.2, '#c3c2b6', { g: 4.3, gc: '#b7a58d', gm: 'fine', G: 'M.16:3#6b6749 D.35:1#e0e0da D.52:1.3#3a3a38 D.66:1#e0e0da G.86:2.8#7b7f80', U: times(4, 'w6:1.4'), at: times(4, [.08, .2, .38, .615, .795, .92]), f: GAL, e: [[0, .025], [.265, .31], [.45, .54], [.685, .725], [.985, 1]].map(([a, b]) => [a, b, 0, 3, '#dededa', 0, 1, 'plaster', .1]), n: [[.55, .67, 4.35, 4.95, '#4b8f5a'], [.74, .97, 4.35, 5, '#3277a8']] }],
  // Dark grey front with white glazed bays; its attic is white
  99013193: [993.6, -90.9, 19.3, '#6c6f75', { g: 3.9, gc: '#3f689c', G: `D.1:1.5${DARK} S.44:3.8#33507f M.82:2.7#3465a8`, U: [...times(4, 'w2:1.75'), 'w3:1.3'], at: [...times(4, [.18, .81]), [.17, .5, .83]], t: '#e2e2de', f: GAL, y: [[.345, .64, 0, 3, GAL, .2]], n: [[.28, .66, 2.95, 3.45, '#27335a']], e: [...between([.17, .5, .83], 1.3, 10.6, 4, 4, WHITE, .2, .68), [0, 1, 4, 4, WHITE, .05, .2, 'plaster', .012], [0, 1, 4, 4, WHITE, .68, 1, 'plaster', .012], [0, 1, 4, 4, '#96523c', -.04, .05, 'plaster', .28]] }],
  99013031: [994.3, -81.9, 17.4, '#b6bfce', { g: 3.7, gc: '#8898b0', G: `D.16:1.2#e4e4de S.64:3.4${DARK}`, U: times(4, 'w3:1.1'), at: times(4, [.16, .525, .85]), f: GAL, n: [[.36, .92, 2.75, 3.3, '#2c7a4b'], [.04, .9, 3.75, 4.5, '#bd5a4c']] }],
  99013122: [995, -72.9, 18.1, '#cfae82', { g: 4.5, j: .7, gc: '#67717f', G: `D.15:1.4${DARK} S.62:5.6#444b54`, U: times(4, 'w2:1.9'), at: times(4, [.51, .83]), f: '#d5d5d0', y: [[.03, .345, 0, 3, '#8d8f90', .04]] }],
  99013194: [996, -60.2, 0, '#d6d6d3', { g: 4.2, j: .4, gc: '#b3aea3', G: `S.16:3.8${DARK} d.4:1.3#e4e4de D.54:1.1#c9c9c3 d.68:1.4#2c6a50 S.87:3.2#7fa594`, U: times(4, 'w4:1.65'), at: times(4, [.145, .395, .61, .857]), f: GAL, e: [[0, 1, 0, 3, '#e2e2e0', .1, .14, 'plaster', .07]], n: [[.03, .29, 2.8, 3.6, '#e2e1dd'], [.76, .98, 2.8, 3.5, '#d5e0d8']] }],
  // Hotel: granite arches, moulded window frames, string courses
  99013100: [997.1, -45.7, 20.5, '#dcdbd6', { g: 4.3, gc: '#b5a99a', gm: 'fine', P: { at: [[.1, 2.3], [.3, 2.2], [.5, 2.2], [.7, 2.2], [.9, 2.2]], d: 2.4, s: 2.3, c: '#8f8374' }, G: `D.3:1.6${DARK} S.62:3.4#2f5a4b S.9:2#2f5a4b`, U: times(5, 'w5:1.25'), t: '#a89e91', f: GAL, e: [[0, 1, 0, 4, '#b5ada1', -.03, .03, 'plaster', .12]], n: [[.38, .78, 3.85, 4.2, '#8a3036']] }],
  99013200: [998.1, -33.6, 0, WHITE, { g: 4.2, G: 'D.15:1.4#cfcfca M.66:4.6#59646c', U: times(5, 'w3:1.6'), at: times(5, [.21, .5, .79]), f: GAL, p: [.5, '#4f5357', 'plaster'] }],
  99013207: [998.7, -25.4, 0, '#aea89d', { g: 3.7, gc: '#bdbab2', G: `D.12:1${DARK} S.6:3.9#5a6a70`, U: ['w1:4.4', ...times(4, 'w2:1.75')], at: [[.5], ...times(4, [.29, .75])], f: GAL, e: [[0, 1, 1, 1, '#aea89d', -.03, .12, 'plaster', .14]] }],
  99013027: [1001.4, 10.7, 0, '#b3a79f', { g: 3.6, gc: '#a9a49b', G: `S${far(62).toFixed(3)}:3#3f6a92 S${far(56).toFixed(3)}:4#3f6a92 D${far(51.5).toFixed(3)}:1.1${DARK} S${far(47).toFixed(3)}:4${DARK} S${far(40).toFixed(3)}:4${DARK} D${far(35.5).toFixed(3)}:1.1${DARK} S${far(31).toFixed(3)}:5#3c5a8a G${far(24.5).toFixed(3)}:3.2#7d8580 D${far(18.3).toFixed(3)}:1.2#2f5a47 O${far(14.6).toFixed(3)}:3.6${HALL} B${far(11).toFixed(3)}:1.4#2f5a47 S${far(7.9).toFixed(3)}:2.3${DARK} R${far(3.9).toFixed(3)}:3.2#74777a D${far(1.1).toFixed(3)}:1${DARK}`.replaceAll('0.', '.'),
    U: [`w${LOW.length}:1.9`, ...times(4, bays.map(q => q[0]).join('') + ':1.7')], at: [[...LOW].reverse().map(far), ...times(4, bays.map(q => far(q[1])))], f: GAL, y: [bay(5.4, 8.7), bay(10.1, 13.3), bay(19.4, 22.8), bay(30.2, 34), bay(48, 51.2)], n: [[far(33.6), far(28.4), 2.8, 3.4, '#31508a']], e: [[0, 1, 1, 1, '#c2b8b0', -.03, .02, 'plaster', .06]] }]
};
// Grass strips with the plane trees between the avenue and its side lanes: [line, width]
export const lugoGrass = [[[1000.5, -156, 1011.3, -9, 1014.2, 28], 2.4], [[1018.1, -156, 1020.2, -122], 2.1], [[1022.5, -88, 1024.9, -57, 1033.1, 60], 2.1]];
export const planRowLugo = W => planTerrace(W, T);
export function rowLugo(B, K, W, c) {
  terrace(B, K, W, c, T); // Vertical red sign of the hotel
  const f = Frame.wall(B, 997.7, -38.6, 996.6, -52.9, W.ground(997.1, -45.7)); f.box('paint', 2.7, 8.2, .25, 2.8, 14.6, 1.05, lin('#dcdbd6'), ''); for (let i = 0; i < 5; i++) f.box('paint', 2.66, 13.4 - i * 1.25, .35, 2.84, 14.3 - i * 1.25, .95, lin('#a83a38'), ''); for (const v of [8.6, 14.1]) f.box('iron', 2.72, v, 0, 2.78, v + .06, .3, lin('#3a3c3c'), '');
}
