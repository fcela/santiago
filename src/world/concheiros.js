// Blocks of Rúa dos Concheiros that were still missing and the west side of Avenida de Lugo behind them, from pictures of 2015 to 2024 on Mapillary. Format of the tables in terrace.js.
// The pictures of the avenue were taken square to the fronts; their positions are 15 m too far north, which the widths of the blocks show.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { planTerrace, terrace } from './terrace.js';
const lin = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b, .6]; }, five = s => Array(5).fill(s), four = s => Array(4).fill(s), GLASS = '#e9e9e6', BLUE = '#1f3f94', PALE = '#e4e4df', TILE = '#bba79a', CREAM = '#e6dcc3', SAND = '#d9c394', GRAN = '#a79b88', BLACK = '#26282a';
const T = {
  // Avenida de Lugo from south to north; left on each front is south
  99016198: [[981, -251, 17.6, TILE, { g: 3.7, G: 'S.5:2.9#30343a', U: five('w1:1.9'), t: '#c9b8ac', n: [[.02, .98, 2.75, 3.45, BLUE]] }], [978.5, -246.8, 0, TILE, { g: 3.7, G: 'S.27:2.7#30343a S.73:2.7#30343a', U: five('w2:1.35'), t: '#c9b8ac', n: [[.01, .99, 2.75, 3.45, BLUE]] }], [973.9, -242.4, 0, TILE, { g: 3.7, G: 'S.5:3.6#30343a', U: five('w2:1.3'), t: '#c9b8ac', n: [[.01, .99, 2.75, 3.45, BLUE]] }], [970.3, -238.3, 0, TILE, { g: 3.7, G: 'G.5:2.8#e2e2de', U: five('w2:1.2'), t: '#c9b8ac' }]],
  99016202: [980.2, -262.8, 0, TILE, { g: 3.7, G: 'G.11:2.9#cfc9c0 R.28:1.4#9b9a96 G.42:2.7#b9b8b3 D.6:1.5#2b2b2b S.82:3.8#cfd3cf', U: five('www:1.15,1.15,1.3'), at: five([.235, .485, .64]), y: [[.05, .17, 0, 4, GLASS, .55], [.31, .41, 0, 4, GLASS, .55], [.715, .94, 0, 4, GLASS, .55]], n: [[.73, .92, 2.9, 3.4, '#7fb0a4']] }],
  99016205: [979, -279, 0, CREAM, { g: 3.6, gc: '#d9d9d5', G: 'G.27:4.2#c4c6c6 D.53:1.05#6a6c6c G.8:3.6#c4c6c6', U: five('wwww:1.9,1.5,1.9,1.5'), at: five([.17, .4, .65, .88]), j: .6, f: '#5a4a40', a: [[.535, .765, 3.6, 17.6, SAND]] }],
  99016197: [978.1, -290.2, 0, PALE, { g: 3.6, gc: '#cfd2d6', G: 'D.2:1.2#3a3c3e O.7:3', U: five('ww:1.9,2'), at: five([.27, .77]), j: .6, f: '#5a4a40', a: [[.55, 1, 3.6, 16.9, '#a3a19c']], n: [[.44, .98, 2.75, 3.35, '#2f7f6c']] }],
  99016199: [977.2, -302.5, 0, CREAM, { g: 3.6, gc: '#c6ced8', G: 'G.24:3.2#dcc94a D.49:1.1#2b2b2b S.78:4.6#2f62a8', U: four('wqqw:1.75,2.7,2.7,1.75'), at: four([.13, .38, .62, .88]), a: [[.06, .2, 3.6, 13.8, SAND], [.81, .95, 3.6, 13.8, SAND]], n: [[.62, .95, 2.85, 3.4, '#2f62a8']] }],
  99016194: [976.5, -314.2, 0, '#c4c3be', { g: 3.7, gc: '#dfcc72', G: 'D.12:.95#d8c65c O.5:3.4 D.86:1.1#d8d8d4', U: five('w4:1.25'), j: .5, n: [[.01, .99, 2.95, 3.5, '#2b3a74']] }],
  99016206: [975.8, -325.1, 17.4, '#ecc6ba', { g: 3.6, G: 'G.24:4.4#d2d4d4 D.58:1.3#2a2c2e G.84:3#d2d4d4', U: five('b4:1.9'), p: [.9, '#b5705c'] }],
  99016216: [975.1, -335.8, 17.6, '#ddddda', { g: 3.6, gc: '#cfd1d2', G: 'D.17:1.2#d0d2d2 R.64:4.6#2f8d82', U: five('ww:2.2,1.9'), at: five([.28, .76]), j: .6, f: '#d9d9d6' }],
  99016207: [974.2, -348, 0, '#d6d5cf', { g: 3.7, gc: '#c7cacd', G: 'G.21:3.5#cfd1d1 D.53:1.3#3c3e40 G.82:3.6#8f7f68', U: Array(6).fill('wwwww:1.7,1.5,1.2,1.5,1.5'), at: Array(6).fill([.14, .34, .53, .73, .9]), j: .5, f: '#dcdcd8' }],
  // Rúa dos Concheiros, west side; left is south
  98959432: [915.8, -272.1, 0, '#d5d4ce', { g: 3.6, gc: '#b4cce2', G: 'W.05:1 D.13:1.1#6a5a4c W.22:1.05 W.33:1.05 S.45:1.6#e6e6e2 S.59:1.8#e6e6e2 D.73:1.4#e6e6e2 S.89:2.6#e6e6e2', U: four('wwwwww:1.1,1.5,1,1.1,1.7,1.9'), at: four([.07, .23, .39, .52, .67, .88]), j: .7, p: [.95, '#2a74b0'], n: [[.8, .98, 2.9, 3.5, '#a8262a'], [.4, .66, 2.75, 3.05, '#e6d6d2']], e: [[.18, .28, 0, 3, '#aba497', .02, .28], [.61, .73, 0, 3, '#aba497', .02, .28], [.81, .95, 0, 3, '#aba497', .02, .28]] }],
  98959416: [913.6, -256.7, 0, '#d3d1c9', { g: 3.6, gm: 'ashlar', gc: '#8f8b84', G: 'S.16:2.6#2b2f2c D.38:1.1#3a3c3e S.58:2.4#2b2f2c S.85:2.8#2b2f2c', U: four('w5:1.3'), j: .6, w: [[.03, .7, 2.9, '#3c4440', 1]], a: [[.27, .33, 3.6, 13.5, '#a8a59d'], [.67, .73, 3.6, 13.5, '#a8a59d']] }],
  98959445: [875.1, -166.8, 10.6, PALE, { g: 4.1, gm: 'ashlar', gc: GRAN, G: 'R.12:1.5#9a9c9c D.33:1.15#c3c6c8 G.72:4.4#e2e2dd', U: ['w4:1.05', '0'], t: 's', y: [[0, .52, 1, 1, GLASS, .7], [.68, 1, 1, 1, GLASS, .7]], a: [[.24, .3, 4.1, 7.2, GRAN, 'ashlar'], [.47, .53, 4.1, 7.2, GRAN, 'ashlar'], [.72, .78, 4.1, 7.2, GRAN, 'ashlar']] }],
  // East side, behind the balustrade; left is north
  99016218: [[886.2, -144.7, 11, '#d9d8d3', { g: 4, gc: BLACK, G: 'd.2:1.2#e6e6e2 S.55:1.9#e6e6e2 S.83:1.8#e6e6e2', U: ['0', '0'], y: [[0, 1, 0, 1, GLASS, .7]], n: [[.3, .98, 2.95, 3.75, '#d9dadb']] }], [883.6, -139.9, 0, '#d9d8d3', { g: 4, gc: BLACK, G: 'S.5:2.4#e6e6e2', U: ['0', '0'], y: [[0, 1, 0, 1, GLASS, .7]] }], [902.7, -141.4, 0, '#d9d8d3', { g: 4, G: '', U: ['0', '0'] }]],
  99016189: [890.9, -151.4, 4.3, '#ccd2d3', { g: 4.3, G: 'W.2:1.1 W.5:1.1 W.8:1.1', U: [], t: '#8b9296', p: [.7, '#8f9294'] }],
  99016192: [896, -158.8, 8.8, '#b9ab97', { g: 2.9, m: 'ashlar', G: 'S.22:2.2#33373a D.5:1.1#33373a S.78:2.2#33373a', U: ['b1:1.2', 'b1:1.2'], at: [[.5], [.5]], t: 's', y: [[.62, .92, 0, 1, GLASS, .7], [.08, .3, 0, 1, GLASS, .5]] }],
  99016201: [901, -166, 8.4, '#dfe3e6', { g: 2.8, G: 'D.15:1.05#4b4d50 W.45:1.7 W.78:1.7', U: ['w3:1.75', 'w3:1.75'], p: [.7, '#a9adb0'] }],
};
// Stone balustrade between the street and the pavement in front of the houses on the east side
const LINES = [[[881.5, -146.9], [898.7, -172.6], [903.5, -169.7]], [[912.7, -184.2], [907.8, -188], [905.2, -183.9], [910.8, -180.8]]], OLD = lin('#8d8678');
export function planConcheiros(W) {
  planTerrace(W, T); W.barriers = W.barriers.filter(q => !(q.k === 'fence' && [[910.8, -180.8], [903.5, -169.7]].some(p => Math.hypot(q.p[0] - p[0], q.p[1] - p[1]) < .3)));
  for (const l of LINES) for (let i = 1; i < l.length; i++) { const [p, q] = [l[i - 1], l[i]], n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / .4); for (let k = 0; k <= n; k++) W.disc(p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n, .3); }
}
export const avenidaLugo = (B, K, W, c) => terrace(B, K, W, c, Object.fromEntries(Object.entries(T).filter(([, r]) => (Array.isArray(r[0]) ? r[0][0] : r[0]) > 950)));
export function concheiros(B, K, W, c) {
  terrace(B, K, W, c, Object.fromEntries(Object.entries(T).filter(([, r]) => (Array.isArray(r[0]) ? r[0][0] : r[0]) < 950))); K.c = OLD;
  for (const l of LINES) for (let i = 1; i < l.length; i++) { const [p, q] = [l[i - 1], l[i]], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.round(L / 2.6)), at = k => [p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n];
    for (let k = 0; k < n; k++) { const a = at(k), e = at(k + 1), y = Math.min(W.ground(...a), W.ground(...e)), f = Frame.wall(B, ...a, ...e, y); f.box('trim', 0, -.4, -.2, f.length, .28, .2, OLD, ''); K.balustrade(f, .16, f.length - .16, .28, 0, .82); f.box('trim', -.18, -.4, -.22, .18, 1.2, .22, OLD, ''); f.box('trim', -.22, 1.2, -.26, .22, 1.3, .26, OLD, ''); } }
}
