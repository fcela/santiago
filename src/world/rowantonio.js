// Rúa da Fonte de Santo Antonio, from street pictures of 2017 to 2026 on Mapillary: the whole south side and the houses at both ends of the north side.
// Format of the tables in terrace.js; a height of 0 keeps the eave that the map of the city gives.
import { planTerrace, terrace } from './terrace.js';
const WHITE = '#dddbd3', STONE = '#9a8f7b', GOLD = '#9e917a', GRAN = '#a39a8a', DARK = '#2a2724', GAL = '#e6e5e0';
const T = {
  // South side, from Rúa da Senra to the east
  1264988654: [148.9, 403.5, 0, WHITE, { g: 3.6, gm: 'ashlar', gc: STONE, G: 'S.2:1.8#33373a D.48:1.1#3a2c22 S.78:2.2#33373a', U: ['r4:1', 'r4:1', 'r4:1'], t: 's', y: [[.45, .98, 1, 2, GAL, .55]] }],
  1126783840: [165, 394.1, 0, '#8b8576', { g: 3.3, m: 'rubble', G: 'S.28:1.9#5b2e2a D.72:1.1#3a2c22', U: ['r3:1', '0', '0'], t: 's', y: [[.02, .98, 1, 2, GAL, .5]] }],
  1126783842: [171.3, 390.3, 0, '#dad5c6', { g: 3.3, G: 'd.27:1.3#4b3a2c B.52:.7 D.8:1.05#4b3a2c', U: ['r2:1.05', 'r2:1.05', '0'], t: 's', y: [[.02, .98, 2, 2, GAL, .5]], a: [[.95, 1, 0, 9, GRAN, 'ashlar']] }],
  1264988678: [177.3, 386.7, 0, STONE, { g: 3.6, m: 'ashlar', G: 'D.12:1.05#e0dfda d.36:1.2#2a3032 S.74:2.6#2a3032', U: ['b3:1.05', 'w3:1.05', 'w3:1.05'], t: 's' }],
  1264988679: [183.3, 383.1, 0, '#cdc6b6', { g: 3.4, gm: 'ashlar', gc: STONE, G: 'd.18:1.3#2b3532 D.5:1.05#2b4a3a d.82:1.3#2b3532', U: ['b3:1.05', 'b3:1.05'], t: 's', y: [[.64, .98, 1, 1, '#4a4e4c', .5]] }],
  1126783844: [191.3, 378.3, 0, WHITE, { g: 3.3, gm: 'ashlar', gc: STONE, G: 'O.3:1.5 D.76:1.05#33302c', U: ['w2:1', 'w2:1', 'w2:1'], t: 's' }],
  1126783845: [197, 374.2, 0, STONE, { g: 3.5, m: 'ashlar', G: 'S.28:2.9#e2e1dc D.62:1.05#5a2a26 S.84:1.8#33373a', U: ['wrwr:1.05', 'wrwr:1.05', 'wrwr:1.05'], t: 's', j: .55 }],
  1126783846: [203.8, 370, 0, GOLD, { g: 3.3, m: 'ashlar', G: 'D.14:1.05#e2e1dc W.48:1.2#33373a d.84:1.15#e2e1dc', U: ['wrw:1.05', 'b3:1.05'], t: 's' }],
  1126783847: [209.6, 366.2, 0, WHITE, { g: 3.1, G: 'd.2:1.15#4b3a2c d.52:1.15#4b3a2c D.84:1#e2e1dc', U: ['wrw:1', '0'], t: 's', p: [.95, '#6c747c'], y: [[.02, .98, 1, 1, GAL, .55]], a: [[0, 1, 2.95, 3.2, '#6c747c']] }],
  1126783848: [215.8, 362.1, 7.2, '#8b8576', { g: 3.2, m: 'rubble', G: 'd.18:1.2#33302c D.52:1.15#24302e W.84:.95', U: ['r3:1.1'], t: 's' }],
  1126783851: [221.3, 358.7, 0, STONE, { g: 3.3, m: 'ashlar', G: 'S.3:1.5#33373a O.78:1.35', U: ['b2:1.05', '0', 'w2:1.2'], t: 's', y: [[.02, .98, 1, 1, '#d5d4cf', .65]] }],
  1126783852: [226.1, 355.8, 0, '#a89878', { g: 3.5, m: 'ashlar', G: 'd.27:1.45#2b3a34 d.74:1.45#2b3a34', U: ['b2:1.15', '0', 'w2:1.1'], t: 's', y: [[.02, .98, 1, 1, GAL, .5]] }],
  1126783853: [231.3, 352.5, 0, WHITE, { g: 3.3, gm: 'ashlar', gc: STONE, G: 'W.18:.95#22302f d.5:1.2#22302f d.82:1.3#22302f', U: ['r2:1.05', '0', '0'], t: 's', y: [[.02, .98, 1, 2, '#dcdbd6', .5]] }],
  1126783854: [236.6, 349.2, 0, WHITE, { g: 3.4, G: 'D.25:1.3#2f4a3d d.72:1.4#33302c', U: ['b2:1.15', '0', '0'], t: 's', p: [1, GRAN, 'ashlar'], y: [[.02, .98, 1, 2, GAL, .5]] }],
  1126783855: [242.3, 345.8, 0, '#827d72', { g: 3.2, m: 'rubble', G: 'W.24:.9#33302c d.6:1.05#e2e1dc R.87:1.3#33302c', U: ['wr:1.05', 'b2:1.05'], t: 's' }],
  539840092: [[249.8, 341.1, 0, WHITE, { g: 3.3, G: 'D.13:1.05#5a1f24 S.42:1.3#3f8a3c D.84:1.25#2f4a3d', U: ['b3:1.05', '0'], t: 's', p: [.85, GRAN, 'ashlar'], y: [[.02, .98, 1, 1, GAL, .6]], a: [[0, .04, 0, 6, GRAN, 'ashlar']] }], [256.4, 342.1, 0, WHITE, { g: 3.3, G: '', U: ['w1:.9', 'w1:.9'], t: 's' }]],
  // North side, from the west
  193108505: [[224.3, 343.5, 0, WHITE, { g: 3, G: 'D.26:1#4a5a54', U: ['w1:.95', 'w1:.95'], at: [[.26], [.26]], t: 's', a: [[0, .06, 0, 9, GRAN, 'ashlar'], [.94, 1, 0, 9, GRAN, 'ashlar'], [.47, .92, 2.1, 2.9, '#c9ccd0']] }], [229.5, 342.8, 0, WHITE, { g: 3, G: 'S.3:1.4#a8322e D.75:1.2#a8322e', U: ['wb:1', 'wb:1'], t: 's', p: [.8, GRAN, 'ashlar'] }]],
  1126783830: [158.5, 383.5, 0, '#ab9f89', { g: 4, m: 'ashlar', G: 'D.07:1.05#24463f S.24:2.2#24463f O.46:1.6 S.67:2.2#24463f S.89:2#24463f', U: ['wwbbbww:1.05', 'wwbbbww:1.05', 'wwbbbww:1.05'], t: 's', y: [[.02, .28, 0, 2, GAL, .7], [.72, .98, 0, 2, GAL, .7]] }],
  1126783829: [169.3, 379, 0, '#877d6d', { g: 3.4, m: 'ashlar', G: 'R.3:2.2#1f4a40 D.78:1.1#1f4a40', U: ['b2:1.1', 'b2:1.1', '0'], t: 's', f: DARK, y: [[.02, .98, 2, 2, GAL, .45]] }],
  192526799: [[175.2, 375.8, 6.4, '#e2e1dc', { g: 3, G: 'S.3:1.8#dcdbd5 D.8:1#a9bcc4', U: ['w2:.9'], at: [[.3, .78]], t: '#c9c7bf' }], [176, 370.5, 6.4, '#e2e1dc', { g: 3, G: '', U: ['b0:1.05'], at: [[.45]], t: 's' }]],
};
// Two outlines overlap on the corner house: the front stands on the outer one and the inner one only carries its roof
export const planRowAntonio = W => { planTerrace(W, T); const [a, b] = [539840092, 539840091].map(i => W.buildings.find(b => b.id === i)); if (a && b) { b.h = a.y + a.h - b.y; b.fit = b.done = 1; } };
export const rowAntonio = (B, K, W, c) => terrace(B, K, W, c, T);
