// Single buildings beside the way in from the east, from street pictures of 2015 to 2024 on Mapillary: the courthouse clad in travertine, the Red Cross building, the large office building behind a wall of rough-faced stone with a steel
// lattice rail, and the white block at the crossing below Rúa de San Pedro with its neighbour. Rows as in terrace.js; faces that no picture shows repeat the seen ones.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { text } from './lettering.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const SASH = '#eceae5', WHITE = '#d8d5cd', DARK = '#1f2123', GREEN = '#2f4a44', TRAV = '#8b877e', STONE = '#a89e86', BEIGE = '#a8987a';
const COURT = 159843480, CROSS = 180591956, OFFICE = 103478966, BANK = 239424552;
// Travertine walls with windows of uneven size
const cube = (x, z, G, k) => [x, z, 0, TRAV, { m: 'fine', g: 4.1, f: DARK, G, U: k ? ['wwwww:1.9,1.1,2.4,1.3,2', 'wwww:2.5,1.2,2.5,1.2', 'wwwww:1.2,2.5,1.2,2.5,1.2'] : ['wwww:2.5,1.2,2.6,1.3', 'wwwww:1.2,2.4,1.2,1.9,1.2', 'wwww:1.9,2.6,1.2,2.4'], at: k ? [[.1, .28, .47, .67, .88], [.13, .36, .6, .85], [.08, .28, .5, .7, .92]] : [[.14, .38, .6, .86], [.08, .27, .5, .7, .92], [.12, .38, .62, .86]] }];
const FACES = [[1032.1, -255.6, 13.6], [1028.9, -266.6, 9.5], [1035.5, -277.1, 7.7], [1034.6, -278.8, 7.9], [1028.6, -284.1, 10.3], [1031.7, -295.4, 13.5], [1036.4, -305.8, 9.3], [1041.4, -313.4, 9], [1046.1, -315.2, 5], [1054.8, -324.6, 11.5], [1064.8, -330.1, 11.6], [1075.4, -330.2, 11.3], [1078.4, -322.5, 11.8], [1073.3, -318.2, 6.1], [1064.9, -316, 13.1], [1060.5, -309.2, 6.6], [1058.4, -296.3, 8.9], [1051.4, -282.1, 9.8], [1041.8, -269.7, 7.2], [1043.4, -262.2, 8.3], [1046.8, -256.9, 5.5], [1046.8, -250.2, 11.6], [1039.6, -247.1, 10.6]];
const T = {
  [COURT]: [cube(1197.5, -358.1, `W.12:2.4 F.33:3.2${DARK} W.47:1.1 D.6:1.9${DARK} W.74:1.1 W.88:1.5`, 0), cube(1211.7, -364.4, 'W.1:1.9 W.3:1.2 W.52:2.6 W.72:1.2 W.9:1.9', 1), cube(1206.4, -378.9, 'W.12:2.4 W.35:1.2 W.6:2.4 W.85:1.9', 0), cube(1192.2, -372.7, 'W.1:1.2 W.3:2.5 W.52:1.2 W.72:1.9 W.9:1.2', 1)],
  // Two storeys with narrow white windows, those above set between those below
  [CROSS]: [[1029.5, -146.6, 7.2, BEIGE, { m: 'fine', g: 3.5, f: SASH, G: 'W.06:.95 W.13:.95 W.22:.95 W.31:.95 W.4:.95 W.5:.95 W.6:.95 W.7:.95 W.8:.95 W.9:.95', U: ['w9:1'], at: [[.17, .26, .35, .45, .55, .65, .75, .85, .95]] }], [1035.8, -130.7, 0, BEIGE, { m: 'fine', g: 3.5, f: SASH, G: '', U: ['0'] }], [1033.8, -163.1, 0, BEIGE, { m: 'fine', g: 3.5, f: SASH, G: 'F.2:1.8#3a4044 F.5:2.2#3a4044 F.8:1.8#3a4044', U: ['w2:1.8'], at: [[.2, .8]], a: [[.05, .95, 2.9, 3.6, '#dcdad4']] }], [1040.7, -138.7, 0, BEIGE, { m: 'fine', g: 3.5, f: SASH, G: 'W.15:.95 W.4:.95 W.6:.95 W.85:.95', U: ['w4:1'] }], [1039.4, -157.2, 0, BEIGE, { m: 'fine', g: 3.5, f: SASH, G: 'W.2:.95 W.5:.95 W.8:.95', U: ['w3:1'] }]],
  [OFFICE]: FACES.map(([x, z, L]) => { const n = Math.max(2, Math.round(L / 2.1)); return [x, z, 0, STONE, { m: 'ashlar', g: 3.1, gc: '#9a917b', f: GREEN, G: Array.from({ length: n }, (_, i) => `W${String(+((i + .5) / n).toFixed(3)).replace(/^0/, '')}:1`).join(' '), U: Array(5).fill(`w${n}:.95`) }]; }),
  [BANK]: [[1065.2, -285.2, 4.5, '#a39c8e', { m: 'ashlar', g: 4.4, gm: 'ashlar', G: 'M.53:3.4#d9d9d4', U: [] }], [1062.7, -286.3, 0, '#a39c8e', { m: 'ashlar', g: 4.4, gm: 'ashlar', G: '', U: [] }]],
  // Crossing below Rúa de San Pedro
  97248554: [[814.3, -215.5, 0, WHITE, { g: 3.6, f: SASH, j: .9, G: 'B.2:1.3 D.52:1#3a3d40 B.82:1.3', U: Array(3).fill('www:1.5,.9,1.5'), at: Array(3).fill([.2, .5, .8]), s: 1 }], [817.5, -224.5, 0, WHITE, { g: 3.6, f: SASH, G: `W.27:1.2 D.52:1#9fb09a W.68:1.5 G.87:2.3#55585a`, U: Array(3).fill('wwww:1.1,.9,1.5,.9'), at: Array(3).fill([.3, .55, .75, .93]) }], [812.1, -230.2, 0, WHITE, { g: 3.6, G: '', U: ['0', '0', '0'] }]],
  97248557: [[815.9, -236.6, 7, '#dedcd5', { g: 3.3, f: SASH, G: 'B.15:1 B.42:1 D.7:1.1#5a4a3c', U: ['wwb:.9,.9,1.3'], at: [[.15, .42, .76]], t: '#c9c4b8' }]],
  97248553: [[816.9, -243.6, 0, '#dad7cf', { g: 3.4, gm: 'rubble', gc: '#8a7c6a', f: SASH, t: '#dcdad4', G: 'W.22:1.6 W.75:1.6', U: ['w2:1', 'w2:1'], e: [[.14, .3, 0, 1, '#a8987a', 0, .28], [.7, .86, 0, 1, '#a8987a', 0, .28]] }], [820, -249.4, 0, '#dad7cf', { g: 3.4, gm: 'rubble', gc: '#8a7c6a', f: SASH, t: '#dcdad4', G: 'W.2:1.5 D.5:1.1#5a4a3c W.8:1.5', U: ['w3:1', 'w3:1'] }]]
};
export function planXulgados(W) {
  planTerrace(W, T); for (const b of W.buildings) if ([COURT, OFFICE, BANK].includes(b.id)) b.roof = null;
  for (const p of [[1185.7, -357.7, 1194.4, -353.9], [1200.8, -351.2, 1206.3, -348.8]]) W.barriers.push({ k: 'hedge', h: 1.2, p, d: .5, far: 1 });
}
export function xulgados(B, K, W, c) {
  terrace(B, K, W, c, T); const white = lin('#dedfdc'), red = lin('#c4262b');
  const e = Frame.wall(B, 1187.7, -362.3, 1207.2, -353.9, W.ground(1197.5, -358.1)); text(K, e.shift(0, 0, .06), 'XULGADOS', 11.2, 3.35, .42, { w: .03, r: .03, c: lin('#8d8f8e') });
  // Red Cross panels on both ends and on the long side
  const panel = (f, u, v, s) => { f.box('paint', u - s, v - s, 0, u + s, v + s, .08, white, 'b'); f.box('paint', u - s * .62, v - s * .22, .08, u + s * .62, v + s * .22, .1, red, 'b'); f.box('paint', u - s * .22, v - s * .62, .08, u + s * .22, v + s * .62, .1, red, 'b'); };
  const g = W.ground(1035.8, -130.7); panel(Frame.wall(B, 1030.6, -130.2, 1041, -131.2, g), 1.9, 5.8, .8); panel(Frame.wall(B, 1039.1, -163.3, 1028.4, -162.9, W.ground(1033.8, -163.1)), 5.3, 6.1, .75);
  const l = Frame.wall(B, 1028.4, -162.9, 1030.6, -130.2, W.ground(1029.5, -146.6)); l.box('paint', .5, 4, 0, 3.9, 5.6, .09, white, 'b'); panel(l.shift(1.3, 4.8, .02), 0, 0, .55);
  // Steel lattice rail on the wall
  const b = W.buildings.find(b => b.id === BANK), f = Frame.wall(B, 1047.3, -243.7, 1083.2, -326.6, b.y + b.h), n = Math.round(f.length / 1.15), s = f.length / n, W1 = .18;
  for (const [v, w, r] of [[.12, W1, .035], [1.02, W1 + .22, .045]]) K.rod(f, [0, v, w], [f.length, v, w], r, 'paint', 6, white);
  for (let i = 0; i < n; i++) { K.rod(f, [i * s, .12, W1], [(i + .5) * s, 1.02, W1 + .22], .022, 'paint', 4, white); K.rod(f, [(i + .5) * s, 1.02, W1 + .22], [(i + 1) * s, .12, W1], .022, 'paint', 4, white); }
  f.box('fine', 0, -.14, -.3, f.length, .04, .12, lin('#a39a8a'), '');
}
