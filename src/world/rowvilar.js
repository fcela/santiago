// East side of Rúa do Vilar: doors, shop windows, balconies and floors above of fourteen houses, from panoramas of 15 October 2026 on Mapillary that show the fronts from the paving to the eaves.
// Rows as in groundfloor.js, openings from north to south.
import { drawGroundFloors, groundFloors } from './groundfloor.js';
import { planTerrace } from './terrace.js';
const WHITE = '#e9e8e3', GREEN = '#1c3a2c', WINE = '#5a2226', STONE = '#a3967c', W = '#e4e2da';
const F = groundFloors([
  [193334539, 111.1, 132.7, 10.4, 4.1, `W.15:1.35#33403a D.48:1.5${GREEN} W.81:1.35#33403a`, { U: ['b3:1.2'], f: '#8a8b84' }],
  [193334556, 109.8, 141, 6.4, 4, 'Y.5:3.3#5a4c38', { U: ['r2:1.1', 'r2:1.05', 'r3:.85'] }],
  [1254403283, 108.9, 147.1, 6, 3.9, `D.18:1.2${GREEN} S.5:1.25#4a3a28 S.82:1.25#4a3a28`, { arch: [[.18, .62, 2.5], [.5, .65, 2.75], [.82, .65, 2.75]], U: ['b3:1', '0', '0'], y: [[.02, .98, 1, 2, WHITE, .55]] }],
  [1254403285, 108, 152.4, 4.8, 3.7, `S.28:1.4${WHITE} S.74:1.5${WHITE}`, { U: ['r2:1.05'], n: [[.14, .42, 2.78, 3.16, WHITE], [.59, .89, 2.78, 3.16, WHITE]] }],
  [193334547, 102.6, 175, 13.4, 4.1, `D.1:1.6${GREEN} D.36:1.6${GREEN} O.63:1.6 O.88:1.6`, { U: ['b4:1.1', 'b4:1.1', 'r4:1'], y: [[.01, .21, 1, 1, '#3a342c', .7], [.79, .99, 1, 1, '#3a342c', .7]], f: '#4d6460' }],
  [193334550, 99.5, 184.9, 7.2, 4, `Y.33:3.3#6a5a44 D.81:1.1${GREEN}`, { arch: [[.81, .58, 2.5]], U: ['r2:1.05', 'r2:1', 'w3:1'] }],
  [193334518, 97.9, 189.8, 3.3, 3.5, `S.27:1${WINE} S.74:1${WINE}`],
  [193334559, 96.1, 194.6, 6.9, 3.5, `D.17:1.3#1c4a30 O.5:1.3 O.83:1.3`, { m: 'p', p: W, U: ['b3:1.05', '0'], y: [[.02, .98, 1, 1, '#dfe6e2', .6]] }],
  [193334555, 94.2, 199.5, 3.7, 3.4, `D.27:1.1#1c4a30 D.76:1.1#1c4a30`, { U: ['b2:.95', 'r2:.9'], n: [[.1, .44, 2.6, 3, '#1a2420'], [.59, .93, 2.6, 3, '#1a2420']] }],
  [193334509, 92.9, 202.8, 3.4, 3.4, `O.26:.8 D.71:1.2#1c4a30`, { m: 'p', p: W, l: W, n: [[.1, .42, 2.6, 3, '#1f4a36']] }],
  [193334512, 91.6, 206, 3.3, 3.7, `S.5:2.4#39424a`, { U: ['r2:.9', 'r2:.9', 'w2:.85'], n: [[.1, .9, 2.8, 3.4, '#3f7fb0']] }],
  [1254383421, 89.2, 212, 9.7, 3.9, `S.17:1.7#e2e2de S.5:2.5#e2e2de d.84:1.4${WHITE}`, { m: 'p', p: '#c5bdae', U: ['r3:1.1', 'wbw:1.1', 'w3:1.1'], B: [0] }],
  [193334540, 85.3, 221.5, 10.8, 4.7, `S.16:1.8#1c2a30 S.45:1.7#1c2a30 O.75:1.7`, { h: 11.2, arch: [[.45, .88, 3.2]], U: ['b4:1.1'], at: [[.14, .41, .57, .84]], w: [[.01, .99, 3, '#b9b2a2', 1.7]], f: '#5b6b70' }],
  [193334516, 80.6, 232.3, 12.9, 4, `D.11:1.6#4a4f58 S.31:1.5#8a2a26 S.5:1.6${WINE} S.69:1.6${WINE} S.87:1.6${WINE}`, { U: ['r5:1.05', 'b5:1', 'b5:.95'], B: [0] }],
], STONE);
export const planRowVilar = W => { for (const b of W.buildings) if (F.T[b.id] && b.look) b.look.arcade = false; planTerrace(W, F.T); };
export const rowVilar = (B, K, W, c) => drawGroundFloors(B, K, W, c, F);
