// Calzada de San Pedro, from Rúa de San Pedro round the bend to Rúa de Belvís: backs of the houses of Rúa de San Pedro with the bare tower house, the blind wall of the chapel, the overgrown garden wall on the outside of the bend,
// the decayed plastered house inside it and the row of old houses on the east side. From a drive of 11 September 2024 (Mapillary); rows as in terrace.js
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { hedge } from './dressing.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const WHITE = '#dedcd5', W = '#e9e8e3', BLACK = '#262a2c', DARK = '#2e2826', STONE = '#8f816d', OLD = '#d6d3ca', FOOT = [.5, '#a49a88'], CEMENT = '#857c72', DECAY = '#b9b2a6';
const T = {
  97262877: [643.9, -66.9, 0, OLD, { g: 2.9, G: 'R.62:2.5#d8dad8', U: ['w1:.9', '0'], at: [[.4], []], apron: 1, t: 's', k: [[.33, .92, '#9fb6c6']] }],
  97262960: [649.4, -66.2, 0, WHITE, { g: 2.9, G: `D.72:.95${BLACK}`, U: ['w2:.85', 'b1:1.1'], f: '#33443f' }],
  97262952: [654.9, -65.7, 0, WHITE, { g: 2.9, G: `D.35:.95${BLACK}`, U: ['w1:.9', 'w1:.9', '0'], f: '#33443f' }],
  // Bare cement tower with one window on each floor and a door filled with broken tiles
  97262896: [[658, -64.2, 0, CEMENT, { g: 3.4, G: 'D.46:1.3#b9bab6', U: ['w1:1.05', 'w1:1.05', 'w1:1.05'], at: [[.46], [.46], [.46]], t: '#93877a', f: '#8a8580', p: [.9, '#6e665d'] }], [663, -62.3, 0, CEMENT, { g: 3.4, G: '', U: ['0', '0', '0'] }]],
  97262886: [661.4, -51.3, 0, '#a89d90', { g: 3.5, G: `W.13:1${W} W.3:.8${W} W.56:1.05${W} D.88:1.3${DARK}`, U: ['r4:1.05'], at: [[.13, .33, .57, .87]], t: '#948778', f: W, p: [1, '#6b4240'] }],
  97262920: [[668.6, -44.4, 5.6, DECAY, { g: 4, G: '', U: ['0'] }], [670.3, -40.9, 5.6, DECAY, { g: 4, G: 'D.45:1.2#c9c6bd', U: ['0'], t: 's', p: [1.1, '#a9a296'] }],
    [669.6, -27.9, 5.6, DECAY, { g: 4, G: 'O.13:.5', U: ['0'], p: [1.1, '#a9a296'], a: [[0, .62, -.3, 5.2, '#84776a', 'rubble']] }]],
  96960013: [[645.8, -60.7, 0, WHITE, { g: 3, G: '', U: ['0'], a: [.47, .6, .74, .93].map((u, i) => [u, u + (i === 2 ? .035 : .018), 0, 3.6, STONE, 'ashlar']).concat([[0, .5, 0, .35, STONE, 'ashlar']]) }], [654, -58.7, 0, WHITE, { g: 3, G: '', U: ['0'], p: [.35, STONE, 'ashlar'] }]],
  98959460: [[675.6, -31.7, 9, WHITE, { g: 3.1, G: `B.12:1.15${BLACK} B.33:1.15${BLACK} D.59:1.05${BLACK} D.79:1.05${BLACK}`, U: ['w4:1.05', 'bwb:1.2,1,1.1'], at: [[.12, .33, .59, .86], [.22, .59, .86]], apron: 1, t: 's', f: '#aebcc2', p: FOOT, s: 1 }],
    [680.3, -37.3, 9, CEMENT, { g: 3, G: '', U: ['0', '0'], a: [[.12, .5, 2.6, 8.4, '#94756d'], [.78, 1, 0, 8.9, '#77716a']] }], [689.3, -38.6, 9, CEMENT, { g: 3, G: '', U: ['0', '0'], a: [[.2, .7, 2.6, 7.6, '#94756d']] }]],
  98959490: [675.3, -22.4, 8.2, WHITE, { g: 3.1, G: 'R.17:2.3#2c6a66', U: ['w3:1', '0'], t: 's', f: W, y: [[.02, .98, 1, 1, W, .8]], s: 1 }],
  98959500: [675, -15.2, 7.9, OLD, { g: 3, G: `D.13:1.15#25505a W.35:.6${BLACK} D.58:1.05#2b4a52 D.86:1.1${DARK}`, U: ['w3:1.15', 'w3:.9'], t: 's', f: '#2f6b4a', p: FOOT, s: 1 }],
  98959476: [674.8, -9.3, 7.7, OLD, { g: 3, G: `D.24:1.2#25505a D.74:1.05${DARK}`, U: ['w2:1.15', 'w2:.9'], apron: 1, t: 's', f: '#2f6b4a', p: FOOT, s: 1 }],
  98959391: [674.7, -3.2, 7.6, WHITE, { g: 3, G: `B.22:1.1${BLACK} D.57:1.05${W} D.86:1.05${DARK}`, U: ['w3:1', 'w3:.85'], apron: 1, t: 's', f: W, p: [.4, '#9aa4ad'], s: 1 }],
  98959394: [674.7, 2.9, 7.5, WHITE, { g: 3, G: `D.25:1.05#26453c D.75:1${DARK}`, U: ['w2:.95', 'w2:.8'], apron: 1, t: 's', f: W, s: 1 }],
  98959370: [674.6, 9.1, 7, OLD, { g: 3.1, G: `D.33:1.1#232b56 B.76:.95${BLACK}`, U: ['w2:1.05'], at: [[.33, .8]], apron: 1, t: 's', f: W, p: [.6, '#b5b0a5'], s: 1 }],
  // Ground floor of granite posts and lintels with iron gates between them
  98959483: [674.3, 18.6, 10.2, OLD, { g: 3.3, gm: 'ashlar', gc: '#857763', G: 'M.13:2.2#2b2a2c M.38:2.2#2b2a2c M.63:2.2#57484f M.88:2.2#57484f', U: ['w4:1.15', 'w4:1'], t: 's', f: '#d8d6cf', s: 1 }],
  98959497: [[673.8, 32.6, 10.4, '#d3ccb4', { g: 3.5, G: `D.07:1.2${DARK} B.23:1.15${BLACK} B.4:1.15${BLACK} B.57:1.15${BLACK} B.74:1.15${BLACK} B.91:1.15${BLACK}`, U: ['w6:1.1', '0'], at: [[.07, .23, .4, .57, .74, .91], []], t: '#a08c72', f: W, p: [1.05, '#a08f78', 'ashlar'], y: [[.1, .99, 1, 1, W, .9]], a: [.07, .23, .4, .57, .74, .91].map(u => [u - .055, u + .055, 3.5, 4.35, '#a89a90']), s: 1 }],
    [677.2, 42.3, 10.4, '#d3ccb4', { g: 3.5, G: '', U: ['0', '0'], p: [1.05, '#a08f78', 'ashlar'] }], [675.5, 40.8, 10.4, '#d3ccb4', { g: 3.5, G: `D.5:1.2${DARK}`, U: ['w1:1.1', '0'], t: '#a08c72', f: W, p: [1.05, '#a08f78', 'ashlar'], y: [[.05, .95, 1, 1, W, .9]] }], [682.2, 45.3, 10.4, '#d3ccb4', { g: 3.5, G: `D.1:1.1${DARK} B.3:1.1${BLACK} B.5:1.1${BLACK} B.7:1.1${BLACK} D.9:1.1${DARK}`, U: ['w5:1.05', 'w5:1.05'], t: '#a08c72', f: W, p: [1.05, '#a08f78', 'ashlar'] }]],
  1230641414: [[667, 1.6, 0, '#dcd9cf', { g: 4.4, G: `W.14:1.1${BLACK} W.37:1.1${BLACK} W.62:1.2${BLACK} W.86:1.4${BLACK}`, U: [], f: '#2c3836', p: [1.2, '#cbc7bb'] }], ...[[661.8, -6.3], [662.6, 7.5], [657.1, 6], [655.9, -1.3]].map(([x, z]) => [x, z, 0, '#dcd9cf', { g: 4.4, G: '', U: [], p: [1.2, '#cbc7bb'] }])],
  97262913: [666.4, 35.3, 0, '#7a6b57', { g: 3, G: '', U: [], a: [[0, 1, -.3, 3.3, '#7d6e5a', 'rubble']] }]
};
// Inner face of the garden wall on the outside of the bend
const BEND = [[663.5, -58.3], [665.7, -55.8], [667.9, -53.8], [670.1, -51.7], [671.9, -50], [673.6, -48.2], [675.2, -46.7], [676.5, -45], [676.4, -41.5], [676.2, -37.6]];
// Paving up to the walls: slabs outside the bend, setts where cars stand on the west side
export function calzadaSurface(line, fill) {
  line(BEND.flatMap(([x, z], i) => i < 7 ? [x - .6, z + .6] : [x - .8, z]), 2, 'slab');
  fill([[669.8, -20, 669.6, 21, 669, 50, 666, 50, 666.6, 21, 666.4, 8, 667.3, -5, 667.4, -17.4, 668.6, -20]], 'sett');
}
// Garden walls on the west side and the two gates in them [north end, south end, leaf colour]
const GATES = [[[667.3, -12.6], [667.3, -9.4], '#2f5a78'], [[666.5, 9.3], [666.5, 11.9], '#1f2a26']];
export function planCalzadaSanPedro(W) {
  // The long house has one straight front as far as its south corner
  const long = W.buildings.find(b => b.id === 98959497), r = long.r[0], i = r.indexOf(673.85); r.splice(i, 6, 673.4, 40.6); long.sides = null;
  planTerrace(W, T);
  for (const p of [[667.4, -17.2, 667.3, -12.6], [667.3, -9.4, 667.3, -4.9], [666.5, 8.1, 666.5, 9.3], [666.5, 11.9, 666.5, 12.9]]) { W.barriers.push({ k: 'wall', h: 2.4, p, m: 'rubble' }); }
  for (const [x, z0, z1] of [[667.3, -17, -5], [666.5, 8.1, 12.9]]) for (let z = z0; z <= z1; z += .5) W.disc(x, z, .4);
  W.buildings.find(b => b.id === 1230641414).roof = null;
  for (const id of [97262920, 97262913]) { const b = W.buildings.find(b => b.id === id); if (b) b.flush = () => true; }
}
export function calzadaSanPedro(B, K, W, c) {
  terrace(B, K, W, c, T);
  for (const [a, b, col] of GATES) { const y = Math.min(W.ground(...a), W.ground(...b)), f = Frame.wall(B, ...b, ...a, y), L = f.length, q = lin(col, .5), s = lin(STONE, .5); for (const u of [0, L]) { f.box('ashlar', u - .24, -.4, -.26, u + .24, 2.75, .24, s, ''); f.box('trim', u - .31, 2.75, -.33, u + .31, 2.9, .31, s, ''); } for (let u = .24; u < L - .3; u += .2) f.box('iron', u, .08, -.03, Math.min(u + .185, L - .24), 2.3, .02 + (Math.round(u * 5) % 2) * .025, q, ''); }
  // Ivy and broom over the garden wall
  for (let i = 1; i < BEND.length; i++) { const f = Frame.wall(B, ...BEND[i], ...BEND[i - 1], 0), y = Math.max(W.ground(...BEND[i]), W.ground(...BEND[i - 1])) + 1.75; hedge(f, f.length, y, y + .55 + (i * 7 % 5) * .09, .55); }
}
