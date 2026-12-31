// Houses round San Clemente, Rúa das Hortas, San Francisco, Xelmírez and Algalia that stand near the cathedral, from street pictures of 2015 to 2026 on Mapillary. Format of the tables in terrace.js.
import { planTerrace, terrace } from './terrace.js';
const WHITE = '#dddbd3', PLASTER = '#d3d0c8', STONE = '#958b79', GRAN = '#a39a8a', GREEN = '#23392f', GAL = '#e6e5e0', BROWN = '#6b3a26', SHEET = '#b4b7b5', OCHRE = '#c9a271';
const sheet = { g: 3.6, gm: 'plaster', gc: OCHRE, G: '', t: 's' };
const S = {
  // Blocks with balconies set back into the front
  1189750634: [-121.7, 163.7, 0, PLASTER, { g: 3.4, G: 'B.1:1.6#6b3a26 M.29:2.5#4a3020 B.47:1.6#6b3a26 D.63:1.6#6b3a26 M.86:2.6#2f4a3c', U: ['wqwwqw:1.35', 'wqwwqw:1.35'], t: 's', p: [.5, GRAN, 'ashlar'], w: [[0, .54, 2.75, '#ddd2c6', .9]] }],
  16849528: [-105.5, 157.6, 0, PLASTER, { g: 3.3, G: 'S.1:1.7#2b3a44 R.25:1.6#6f6a62 S.4:1.6#2b3a44 d.58:1.5#5a7078 M.83:3.2#6b3a1e', U: ['wqwwqw:1.35', 'wqwwqw:1.35'], t: 's', p: [.5, GRAN, 'ashlar'], a: [[0, .5, 2.72, 3.1, '#3c2a26'], [.68, 1, 2.8, 3.05, '#d9d8d3']] }],
  // House clad in corrugated sheet over an ochre base; its street front is plastered
  201205335: [[-149, 168.9, 0, WHITE, { g: 3.1, G: 'G.5:2.6#dfe1e2', U: ['w1:1.4', 'w1:1.3', 'w1:1.3'], at: [[.55], [.55], [.55]], t: 's', a: [[0, 1, 3.05, 3.25, GRAN, 'ashlar'], [0, .07, 0, 10.2, GRAN, 'ashlar']] }], [-153.8, 145.8, 0, SHEET, { ...sheet, U: ['w3:1.35', 'w3:1.35', 'w3:1.1'] }], [-159.4, 151.9, 0, SHEET, { ...sheet, U: [] }], [-158.1, 156.7, 0, SHEET, { ...sheet, U: ['w1:1.2', 'w1:1.2', '0'] }], [-153.8, 157.3, 0, SHEET, { ...sheet, U: [] }], [-150, 156.3, 0, SHEET, { ...sheet, U: [] }]],
  // Low white house with a coat of arms; the upper floor stands back behind the tiles and is a separate outline on the map
  1232794107: [[-166.7, 157.7, 3.5, WHITE, { g: 3.5, G: 'W.1:1.5#e9e8e2 W.52:.95#e9e8e2 W.8:.5#e9e8e2 W.89:.5#e9e8e2', U: [], t: 's', a: [[.3, .355, 1.75, 2.75, GRAN, 'carved']] }], [-159, 161.8, 3.5, WHITE, { g: 3.5, G: 'W.3:1.1#e9e8e2 W.72:1.1#e9e8e2', U: [], t: 's' }]],
  1232794108: [-166.4, 159.9, 6, WHITE, { g: 3.6, G: '', U: ['w2:1.2'], t: 's' }],
  1248684846: [[-69.7, 150.3, 5.8, WHITE, { g: 3, G: '', U: ['0'], y: [[.03, .97, 0, 0, GAL, .3]] }], [-68, 152.8, 0, WHITE, { g: 3, G: '', U: ['0'], y: [[.03, .97, 0, 0, GAL, .3]] }]],
  504637345: [-86.8, -174.9, 0, '#d5d2ca', { g: 3.2, G: 'D.36:1.5#4a2c1a', U: ['w1:1.2'], at: [[.38]], t: 's' }],
  // Block between Rúa de Xelmírez and Rúa da Conga: ashlar ground floor with arches, wrought balconies, corner strips
  193141443: [[176.1, 71.9, 0, '#cfc6b0', { g: 3.5, gm: 'ashlar', gc: GRAN, G: 'A.1:1.2#4a4038 A.3:1.2#4a4038 A.5:1.2#4a4038 A.7:1.2#4a4038 A.9:1.2#4a4038', U: ['b5:1.1', 'r5:1.1'], t: 's', a: [[0, .045, 3.5, 12, GRAN, 'ashlar'], [.955, 1, 3.5, 12, GRAN, 'ashlar']] }], [181.3, 83.3, 0, WHITE, { g: 3.5, gm: 'ashlar', gc: GRAN, G: 'A.09:1.3#4a4038 A.25:1.3#4a4038 A.41:1.3#4a4038 A.58:1.3#4a4038 A.75:1.3#4a4038 A.91:1.3#4a4038', U: ['b6:1.15', 'r6:1.1'], t: 's', a: [[0, .04, 3.5, 12, GRAN, 'ashlar'], [.96, 1, 3.5, 12, GRAN, 'ashlar'], [0, 1, 7.4, 7.6, GRAN, 'ashlar']] }], [172.2, 92.4, 0, WHITE, { g: 3.6, gm: 'ashlar', gc: GRAN, G: 'A.12:1.2#4a4038 A.36:1.2#4a4038 A.61:1.2#3a2456 A.85:2.5#3a2456', U: ['b4:1.15', 'r4:1.1'], t: 's', a: [[.95, 1, 3.6, 12.6, GRAN, 'ashlar']] }]],
  // Corner with a coat of arms between the windows of the main floor
  539527187: [247.6, -167.6, 0, '#8f8674', { g: 3.7, m: 'ashlar', G: 'd.3:1.4#2f4a40 B.74:1.05', U: ['b2:1.2', 'r2:1.1', 'w2:1.05'], t: 's', f: GREEN, r: [[.41, .59, 4.7, 6.5, 7]] }],
  193117490: [[31.8, -255.2, 0, WHITE, { g: 3.3, G: 'W.28:1.2#2f5a46 D.72:1.1#23392f', U: ['w2:1.15', 'w2:1.1'], t: 's', f: '#2f5a46', p: [1, GRAN, 'ashlar'] }], [38.8, -256.8, 0, WHITE, { g: 3.1, G: 'W.3:1.1 W.7:1.1', U: ['w2:1', 'w1:.9'], t: 's', p: [1.1, GRAN, 'ashlar'] }]],
  // Rúa do Pombal side
  543776211: [-304.6, 3.5, 0, '#aba596', { g: 3.7, m: 'ashlar', G: 'S.16:1.8#4a2c24 S.38:1.2#4a2c24 D.58:1.2#5a2a20 S.82:1.8#4a2c24', U: ['w6:.85', 'w6:.85'], f: '#4a2c24' }],
  543776210: [-299.9, 14, 0, WHITE, { g: 3.6, gm: 'rubble', gc: '#8a8172', G: 'B.2:.9 M.52:1.6#e6e5e0 d.88:1.05', U: ['w3:1.05', 'w3:1.05'], t: 's' }],
  // Police station: granite ashlar with rows of narrow windows
  100510279: [[-51.8, 229.1, 0, '#a89f8f', { g: 4, m: 'ashlar', G: [...Array(13)].map((_, i) => i === 7 ? 'S.58:2.6#22262a' : `W${((i + .5) / 13).toFixed(3).slice(1)}:.7#4a5552`).join(' '), U: ['w14:.8', 'w14:.8', 'w14:.7'], f: '#4a5552', a: [[0, 1, 11.2, 11.4, GRAN, 'ashlar']] }], [-58, 209.6, 0, '#a89f8f', { g: 4, m: 'ashlar', G: '', U: ['w2:.45', 'w2:.45', 'w2:.9'], f: '#3f8a8e' }]],
};
export function planRowClemente(W) {
  planTerrace(W, S);
  // The garden wall north of the house with the double door ends at the corner of that house
  for (const b of W.barriers) if (b.k === 'wall' && Math.hypot(b.p[0] + 81.7, b.p[1] + 196.3) < .3) b.p = [...b.p.slice(0, 4), -87, -178.8];
}
const part = ids => { const T = Object.fromEntries(ids.map(i => [i, S[i]])); return (B, K, W, c) => terrace(B, K, W, c, T); };
export const clementeSouth = part([1189750634, 16849528, 201205335, 1232794107, 1232794108, 1248684846, 100510279]), clementeNorth = part([504637345, 193117490]), clementeEast = part([193141443, 539527187]), clementeWest = part([543776211, 543776210]);
