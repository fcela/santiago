// Costa de San Marcos: Hotel Santiago Apóstol, the white building beside it and the pink house opposite, from street panoramas of August 2026 (Mapillary). Format of the table in terrace.js.
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { planTerrace } from './terrace.js';
const WHITE = '#e3e0d6', SLATE = '#4d515b', DARK = '#2b2d30', F = groundFloors([], WHITE, WHITE), four = a => [a, a, a, a], bays = [.06, .17, .28, .39, .5, .61, .72, .83, .94], long = [.08, .22, .36, .5, .64, .78, .92];
const annex = (x, z, h, shop) => [x, z, h, WHITE, { g: 3.6, f: '#d8d8d4', G: shop ? 'G.2:4#8a8d8c F.5:4 W.8:1.6' : 'W.2:1.6 G.5:4#8a8d8c W.8:1.6', U: ['bwwbwwb:1.4,1.9,1.9,1.4,1.9,1.9,1.4', 'w7:1.9'], at: [long, long], n: shop ? [[.3, .75, 3, 3.5, '#3f8a4c']] : [] }];
Object.assign(F.T, {
  231161130: [[3527, -947.5, 16.4, WHITE, { g: 3.7, gc: SLATE, f: DARK, G: `F.1:4${DARK} F.26:4${DARK} D.4:1.8#2b2d30 F.56:4${DARK} F.74:4${DARK} F.91:3.4${DARK}`, U: four('w9:2.3'), at: four(bays), e: [[0, 1, 1, 4, SLATE, 0, .3, 'paint', .35]], a: [[0, 1, 15.5, 16.4, '#3c403c']] }], [3508, -957, 0, WHITE, { g: 3.7, f: DARK, G: 'F.3:3 F.7:3', U: four('w3:1.3'), a: [[0, 1, 15.2, 16.4, SLATE]] }]],
  555716070: annex(3550.5, -969.5, 11.6, 1), 1270456032: annex(3570, -984.5, 11.4), 1270456033: annex(3589, -998.5, 11.2),
  555716076: [[3544, -910, 6.6, '#dc9f95', { g: 3.1, t: 's', f: WHITE, G: `W.1:1.4 D.29:1.6#6f6f6c O.47:1.6 W.66:2 D.84:2.2${WHITE}`, U: ['w5:1.3,1.3,1.7,2.2,2.2'], at: [[.08, .2, .39, .66, .87]], a: [[.52, .535, 0, 6.6, '#a59a88'], [0, 1, 3, 3.15, '#a59a88'], [0, .05, 0, 3, '#c9bca8']] }]]
});
const IDS = [231161130, 555716070, 1270456032, 1270456033];
export function planMarcos(W) { planTerrace(W, F.T); for (const b of W.buildings) if (IDS.includes(b.id)) b.roof = null; }
export function marcos(B, K, W, c) { drawGroundFloors(B, K, W, c, F); }
