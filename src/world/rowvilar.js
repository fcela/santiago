// East side of Rúa do Vilar: doors, shop windows, balconies and floors above of three houses, from panoramas of 15 October 2026 on Mapillary that show the fronts from the paving to the eaves.
// Rows as in groundfloor.js, openings from north to south.
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { planTerrace } from './terrace.js';
const WHITE = '#e9e8e3', GREEN = '#1c3a2c', WINE = '#5a2226', STONE = '#a3967c', W = '#e4e2da';
const F = groundFloors([
  [193334555, 94.2, 199.5, 3.7, 3.4, `D.27:1.1#1c4a30 D.76:1.1#1c4a30`, { U: ['b2:.95', 'r2:.9'], n: [[.1, .44, 2.6, 3, '#1a2420'], [.59, .93, 2.6, 3, '#1a2420']] }],
  [193334509, 92.9, 202.8, 3.4, 3.4, `O.26:.8 D.71:1.2#1c4a30`, { m: 'p', p: W, l: W, n: [[.1, .42, 2.6, 3, '#1f4a36']] }],
  [1254383421, 89.2, 212, 9.7, 3.9, `S.17:1.7#e2e2de S.5:2.5#e2e2de d.84:1.4${WHITE}`, { m: 'p', p: '#c5bdae', U: ['r3:1.1', 'wbw:1.1', 'w3:1.1'], B: [0] }],
], STONE);
export const planRowVilar = W => { for (const b of W.buildings) if (F.T[b.id] && b.look) b.look.arcade = false; planTerrace(W, F.T); };
export const rowVilar = (B, K, W, c) => drawGroundFloors(B, K, W, c, F);
