// Rúa da Ponte de San Lázaro, houses beside those of lazaro.js, from street panoramas of August 2026 (Mapillary). Format of the table in terrace.js.
import * as THREE from 'three/webgpu';
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { planTerrace } from './terrace.js';
const lin = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b, 0]; }, WHITE = '#e4e3de', DARK = '#2b2d2f', RED = '#a8413a', F = groundFloors([], WHITE, WHITE);
Object.assign(F.T, {
  1112792380: [2921.5, -671.2, 5.7, WHITE, { g: 2.9, f: WHITE, G: `F.13:1.3#eceae5 W.47:1.6 F.83:1.2${DARK}`, U: ['wbw:1.25,1.1,1.25'], at: [[.17, .5, .83]], a: [[0, 1, 5.35, 5.7, '#8c8a85'], [0, 1, 0, .25, '#a3583c']] }],
  1112792386: [2931.5, -681.9, 8, '#b3a99c', { m: 'plaster', g: 2.6, gc: '#a39a8e', f: WHITE, G: 'G.2:4.2#868b8d', U: ['wwr:2.3,1.3,1.9', 'r4:1.6'], at: [[.2, .52, .83], [.23, .47, .67, .87]], e: [[0, 1, 1, 1, '#b9afa2', 0, .3, 'plaster', .55]], a: [[.76, .9, 4.6, 5, '#b5502f']] }],
  1112792385: [2940.9, -681.6, 6.4, '#c1b6a7', { g: 3.2, f: WHITE, G: 'd.13:1.1#e4e3de R.68:3.2#e6e5e1', U: ['b1:1.1'], at: [[.17]], y: [[.44, 1, 0, 0, WHITE]] }],
  1112792384: [2947.7, -682, 6.4, '#c1b6a7', { g: 3.2, f: WHITE, G: 'R.35:3.2#e6e5e1 M.85:1#b9bab8', U: ['b1:1.1'], at: [[.83]], y: [[0, .6, 0, 0, WHITE]], n: [[.05, .65, 2.75, 3.1, '#54773f']] }],
  1112792383: [2955, -680.4, 5.9, RED, { g: 2.9, f: '#4a3a30', G: `O.5:5.5`, U: ['0'], y: [[.04, .96, 0, 0, '#4a3a30', .3]] }],
  1112792378: [[2994.5, -639.8, 5.3, '#a99b86', { g: 2.7, t: 's', f: '#5a4436', G: 'W.2:1 D.55:1#2f4a35 W.8:1', U: ['w3:1'] }], [2985.8, -643.1, 0, '#a99b86', { g: 2.7, t: 's', f: '#5a4436', G: 'D.35:1#2f4a35 W.75:.9', U: ['w1:1'], at: [[.55]] }]],
  878857326: [[2891.8, -632.3, 5.5, '#97474a', { g: 2.9, f: WHITE, G: 'F.17:4 F.5:4 F.83:4', U: ['w3:2.2'], gc: '#d9d6cc' }], [2899.6, -628.1, 0, '#97474a', { g: 2.9, f: WHITE, G: 'W.5:2', U: ['w1:2.2'] }]],
  878857331: [2874.3, -616, 5.3, '#c98445', { g: 2.7, f: WHITE, G: 'W.3:1.3 D.75:1.1#5a3a28', U: ['w2:1.2'] }],
  1234993362: [[3002.6, -634.5, 3, '#d6d0c1', { g: 2.9, G: 'D.1:1.1#3a2320', U: [], p: [.3, '#8c2a2c'] }], [3005.2, -640.9, 0, '#d6d0c1', { g: 2.9, G: 'D.8:1#3a2320', U: [], p: [.3, '#8c2a2c'] }]]
});
// Garden walls along the pavement are plastered and painted red
export function planPonte(W) { planTerrace(W, F.T); for (const b of W.barriers) if (b.k === 'wall' && b.p[0] > 2940 && b.p[0] < 2967 && b.p[1] > -681 && b.p[1] < -666) { b.h = 1.15; b.c = lin(RED); b.m = 'plaster'; } }
export function ponte(B, K, W, c) { drawGroundFloors(B, K, W, c, F); }
