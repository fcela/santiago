// Houses above the retaining wall between Mazarelos and Patio de Madres, the east side of Rúa da Virxe da Cerca opposite the Faculty of Philosophy, the arcades of Rúa das Orfas, Praza da Atalaia and the corner of San Roque, from street pictures of 2015 to 2026 on Mapillary. Format of the tables in terrace.js.
import { planTerrace, terrace } from './terrace.js';
const WHITE = '#dddbd3', CREAM = '#d9d3c0', STONE = '#958b79', DARK = '#83796a', GRAN = '#a39a8a', GREEN = '#23392f', GAL = '#e6e5e0', GREY = '#aeaca5', plain = { g: 3, G: '', U: [] };
const S = {
  // Two balconies and a gallery over a shop, with the white side wall standing above the lower house next to it
  193108494: [[263.2, 314.3, 14.2, STONE, { g: 3.8, m: 'ashlar', G: 'D.22:1.4#1f2226 S.6:2.1#1f2226 D.88:.9#1f2226', U: ['b2:1.15', 'b2:1.15', '0'], t: 's', y: [[.02, .98, 2, 2, GAL, .45]] }], [260, 305.6, 0, WHITE, plain], [264.35, 310.85, 0, WHITE, plain]],
  193108512: [[265.3, 308.2, 8.6, '#7f7d77', { g: 2.9, m: 'rubble', G: 'L.28:1.2 L.72:1.2', U: ['r2:1.15'], t: 's' }]],
  // Corner house with galleries on two floors
  193108514: [[269.8, 304.4, 10.6, STONE, { g: 3.9, m: 'ashlar', G: 'd.18:1.1#e6e5e0 L.52:1.1 d.85:1.1#e6e5e0', U: ['0', '0'], y: [[.02, .98, 0, 0, GAL, .5], [.02, 1, 1, 1, GAL, .5]] }], [269.2, 296.3, 0, WHITE, { g: 3.9, G: 'd.22:1.2#e6e5e0 W.7:1', U: ['r1:1.15', '0'], at: [[.22]], t: 's', a: [[0, .06, 0, 7.2, GRAN, 'ashlar'], [0, .5, 3.75, 3.95, GRAN, 'ashlar']], y: [[0, .6, 1, 1, GAL, .5]] }]],
  192527631: [[294.2, 295.9, 0, CREAM, { g: 3.6, G: 'W.18:1.3 W.5:1.3 D.8:1.3#4a3020', U: ['w3:1.15'], t: 's' }], [287.7, 295.3, 0, WHITE, { g: 3.6, G: '', U: ['w1:1.25'], at: [[.74]], t: 's' }], [291.2, 289.3, 0, WHITE, { g: 3.6, G: 'W.3:1 W.7:1', U: ['w3:1'], t: 's' }]],
  192527630: [[303.6, 291.7, 0, CREAM, { g: 2.9, G: 'D.42:1.1#8a3a22 d.8:1.8#4a4a48', U: ['w3:.95', 'w2:.95'], at: [[.12, .42, .8], [.12, .42]], t: 's', y: [[.6, 1, 1, 1, GAL, .5]], w: [[.55, .98, 2.45, '#d8cfbd', 1.5]] }], [306.2, 286, 0, WHITE, { g: 2.9, G: 'B.25:1.8#e6e5e0 d.7:1.4#4a4a48', U: ['w1:1', '0'], at: [[.3]], t: 's', y: [[0, 1, 1, 1, GAL, .5]], w: [[.05, .95, 2.45, '#d8cfbd', 1.6]] }]],
  // East side of Virxe da Cerca, from the corner with the green shop northwards
  1125224104: [[326.3, 292.1, 0, WHITE, { g: 3.5, G: 'S.5:2.6#8fae2a', U: ['w1:1.1', 'w1:1.1'], t: 's' }], [324.9, 295.8, 0, WHITE, { g: 3.5, G: 'S.5:2.6#8fae2a', U: ['w1:1.1', 'w1:1.1'], t: 's' }], [331.3, 306.8, 0, WHITE, { g: 3.5, G: 'S.14:2.8#8fae2a M.45:2.4#8d8f8e M.75:2.4#8d8f8e', U: ['w3:1.15', 'w3:1.15'], t: 's', a: [[.02, .28, 3, 3.35, '#2b2f2c']] }], [325.85, 299.1, 0, WHITE, plain]],
  1125224103: [330.9, 284.8, 8.6, STONE, { g: 4.2, m: 'ashlar', G: 'S.12:1.4#23392f D.3:1.3#2f6a50 S.5:2#23292a D.7:1.3#2f6a50 D.88:1.3#2f6a50', U: ['b4:1.15'], at: [[.14, .4, .6, .86]], t: 's', f: '#2f4a40', y: [[.03, .25, 0, 0, GAL, .8], [.75, .97, 0, 0, GAL, .8]] }],
  1125224102: [335.8, 275.8, 9.8, CREAM, { g: 3.4, G: 'S.18:1.3#2c4a40 d.5:1.4#1f2226 S.83:1.7#3fae8e', U: ['r3:1.1', '0'], t: 's', p: [.5, GRAN, 'ashlar'], y: [[.02, .98, 1, 1, GAL, .5]] }],
  1125224101: [339.3, 268.6, 14.2, CREAM, { g: 3.4, G: 'D.17:1.2#6b3a26 S.5:1.6#4a6a60 D.83:1.3#23392f', U: ['b3:1.15', 'r3:1.1', 'r3:1.1', 'w3:1'], t: 's' }],
  1125224100: [342.6, 262.1, 0, WHITE, { g: 3.3, G: 'D.25:1.2#5a4630 S.68:1.6#4a4a48', U: ['r2:1.1', '0'], t: 's', y: [[.02, .98, 1, 1, GAL, .5]] }],
  // Arcade on Rúa das Orfas: three arches on round columns, then one wide arch under a balcony
  1189112015: [[130.7, 331.65, 0, STONE, { g: 4.2, m: 'ashlar', G: 'S.25:2#3a2c22 S.55:2#3a2c22 D.85:1.2#4a2218', U: ['r3:1.15', 'r3:1.1'], at: [[.18, .5, .82], [.18, .5, .82]], P: { at: [[.18, 2.2], [.5, 2.2], [.82, 2.2]], c: WHITE }, t: 's' }], [127.9, 337.3, 0, STONE, { g: 4.2, m: 'ashlar', G: 'D.5:1.8#2b1d18', U: ['b1:1.3', 'r1:1.15'], P: { at: [[.5, 3.2]], c: '#7f776a' }, t: 's', f: '#5a463c' }]],
  // Praza da Atalaia
  193124131: [[238.9, -261.9, 0, WHITE, { g: 3.1, gm: 'ashlar', gc: DARK, G: 'd.15:1#1f4a2c B.55:1.05#1f3a28 B.85:1.05#1f3a28', U: ['w3:1.05', 'w3:1.05'], f: '#33302a', t: '#cdbf8a', a: [[0, 1, 2.98, 3.1, GRAN, 'ashlar']], w: [[.35, 1, 2.5, '#1f4a34', .5]] }], [241.5, -258.7, 0, GREY, { g: 3.1, G: 'B.5:1', U: ['w1:1', '0'], t: 's', p: [1, '#7e848a'] }]],
  193124129: [[248.5, -257, 0, WHITE, { g: 3.6, G: 'O.62:1.9#1f2226', U: ['w2:1.1', 'w2:1.1'], t: 's' }], [243.7, -253.3, 0, GREY, { g: 3.6, G: 'W.5:.8', U: ['w2:.9', 'w2:.9'], t: 's' }]],
  193124125: [[226.3, -271.3, 0, STONE, { g: 3, m: 'ashlar', G: 'D.25:1.1#1c2622 W.75:1.2', U: ['w2:1.05', 'w2:1.05'], t: 's' }], [223, -274.6, 0, GREY, { g: 3.4, G: '', U: ['w2:.9', 'w2:.9'], at: [[.25, .75], [.25, .75]], t: 's', p: [1.2, '#7e848a'] }]],
  193124135: [215.9, -276.4, 0, WHITE, { g: 3.6, G: 'D.3:1.2#2b2320 W.75:.7', U: ['w2:.9', 'w2:.9'], t: 's', p: [1.3, '#7e848a'] }],
  // Corner of San Roque, granite corner strips
  626039024: [[285, -257.7, 0, WHITE, { g: 3, G: 'd.3:1.2#dfe1da B.72:1.1', U: ['w2:1.1', 'w2:1.1'], at: [[.3, .72], [.3, .72]], t: 's', p: [.6, '#8a8983'], a: [[.97, 1, 0, 8.7, GRAN, 'ashlar']] }], [277.8, -258, 0, WHITE, { g: 3, G: 'L.4:1 D.82:.9#6b3a26', U: ['w1:1.05', 'w1:1.05'], at: [[.4], [.4]], t: 's', p: [.6, '#8a8983'], a: [[0, .1, 0, 8.7, GRAN, 'ashlar']] }]],
};
export const planRowMazarelos = W => planTerrace(W, S);
const part = ids => { const T = Object.fromEntries(ids.map(i => [i, S[i]])); return (B, K, W, c) => terrace(B, K, W, c, T); };
export const mazarelosWall = part([193108494, 193108512, 193108514, 192527631, 192527630]), cercaEast = part([1125224104, 1125224103, 1125224102, 1125224101, 1125224100]), orfasArcade = part([1189112015]), atalaia = part([193124131, 193124129, 193124125, 193124135, 626039024]);
