// Rúa da Trisca and the top of Corredoira das Fraguas, from street pictures of November 2017 on Mapillary.
import { planTerrace, terrace } from './terrace.js';
const GAL = '#ebebe6', WHITE = '#dddcd8', DARK = '#26292b', GREEN = '#1f4a3a', GREY = '#8e9198', LILAC = '#a3aabd', ORANGE = '#cc8a69';
const T = {
  // West side, from the calzada down
  99004053: [
    [744.9, 71.2, 0, WHITE, { g: 3, G: 'W.15:.9#24503c D.36:1.1#1f4a3a L.56:1.2#24503c W.84:.9#24503c', U: ['w4:1'], t: 's', f: GREEN, p: [.5, GREY, 'plaster'] }],
    [751.6, 77.3, 0, WHITE, { g: 3, G: 'L.25:1.1#24503c D.8:1#1f4a3a', U: ['w2:1'], t: 's', f: GREEN, p: [.5, GREY, 'plaster'] }]],
  99004033: [765.1, 105.5, 0, WHITE, { g: 3.3, G: 'D.2:1.1#1c1d1f B.54:1.1#ebebe6 B.84:1.1#ebebe6', U: ['w3:1.1'], t: '#b0b4be', f: GAL, p: [.5, '#b0b4be', 'plaster'] }],
  99004036: [766.2, 112.1, 0, '#d3cfd4', { g: 3.7, G: 'W.22:1.2#ebebe6 W.52:1.1#ebebe6 D.84:1#dcdcd6', U: ['w3:1.1', 'w3:1.1'], t: 's', f: GAL, p: [1.1, LILAC, 'plaster'] }],
  99004050: [767.4, 118.8, 0, '#dfddd2', { g: 3.4, G: 'D.17:1.1#e2e2dc W.47:.9#ebebe6 G.8:2.2#e4e4de', U: ['w3:1'], t: '#75809a', f: GAL, p: [.7, '#75809a', 'plaster'] }],
  99004044: [769.4, 128.3, 0, WHITE, { g: 3.3, gm: 'fine', gc: '#b5a68e', G: 'O.17:3.2#26292b D.47:1.2#1f4a3a W.68:1.3#24403a W.88:1.3#24403a', U: ['w4:1.4'], t: '#cfcdc6', f: '#24403a' }],
  99004019: [771.9, 139.1, 0, WHITE, { g: 3.6, G: 'R.14:2.4#33363a W.42:1.1#ebebe6 W.6:1.1#ebebe6 D.8:1.1#3a3d40 W.93:.9#ebebe6', U: ['w5:1.15', 'w5:1.15'], t: '#d6d5d0', f: GAL, p: [.9, GREY, 'plaster'], e: [[0, 1, 0, 1, GREY, .3, .76, 'plaster', .02]] }],
  99004028: [773.9, 148.1, 0, '#dad9d2', { g: 3.4, G: 'B.17:1.4#ebebe6 B.5:1#ebebe6 D.85:1.1#e4e4de', U: ['w3:1', 'w3:1'], t: 's', f: GAL, y: [[.02, .32, 0, 1, GAL, .5], [.7, .98, 0, 1, GAL, .5]] }],
  99004051: [
    [775.4, 155.5, 0, WHITE, { g: 3.5, G: 'D.62:1#dcdcd6 D.86:1#dcdcd6', U: ['w2:1.1', 'w2:1.1'], at: [[.58, .87], [.58, .87]], t: 's', f: GAL, p: [.6, '#8d8779', 'fine'] }],
    [773.6, 159.1, 0, WHITE, { g: 3.5, G: 'B.5:1.6#ebebe6', U: ['0', '0'], t: 's', f: GAL, y: [[.04, .96, 0, 1, GAL, .7]] }]],
  // East side
  99013131: [768.4, 89.4, 0, '#d6d6d1', { g: 3.2, G: 'W.2:.8#26362f W.45:.9#26362f D.78:1.2#1f3a30', U: [], t: '#8b8f98' }],
  1550030056: [772.4, 95, 0, '#d2d2cc', { g: 3.2, G: '', U: [] }],
  99013018: [775.4, 114.7, 0, '#dddcd8', { g: 3.4, G: 'W.2:1#ebebe6 D.5:1.1#4a4640 W.8:1#ebebe6', U: ['w3:1.1', 'w3:1.1'], t: GREY, f: GAL, e: [[0, 1, 0, 1, GREY, .3, .76, 'plaster', .02]] }],
  99013208: [776.6, 121.5, 0, '#d9d9d7', { g: 3.4, m: 'fine', G: 'D.2:1.1#26292b R.55:2.6#6d7175 D.88:.9#26292b', U: ['w2:1.1', 'w2:1.1'], t: '#75777c', f: GAL }],
  99013155: [777.7, 128.3, 4, '#d9d9d5', { g: 3.4, G: 'W.18:.8#dcdcd6 D.5:1.1#7d8794 W.83:1.1#dcdcd6', U: [], t: '#7a849c', p: [.9, '#7a849c', 'plaster'] }],
  99013142: [778.8, 134.4, 0, WHITE, { g: 3.3, G: 'L.2:1#1f5a3a D.52:1.4#1f5a3a L.84:1.3#1f5a3a', U: [], t: '#a8957c', p: [.3, '#a8957c', 'plaster'] }],
  // Corredoira das Fraguas, west side
  99004026: [793.7, 179.8, 0, WHITE, { g: 3.6, G: 'G.25:2.8#dcdcd6 D.6:1.1#4a4640 W.85:1.2#ebebe6', U: ['w4:1.1', 'w4:1.1'], t: 's', f: GAL }],
  99004043: [790, 190.5, 0, WHITE, { g: 3.4, G: 'W.15:1.1#ebebe6 D.38:1.1#4a3226 W.62:1.1#ebebe6 W.86:1.1#ebebe6', U: ['w4:1.1', 'w4:1.1'], t: '#a39684', f: GAL, p: [.7, '#a39684', 'plaster'] }],
  99004056: [786, 201.8, 0, WHITE, { g: 3.4, G: 'W.1:1.1#ebebe6 D.28:1.1#6a3a2a W.42:1.1#ebebe6 W.58:1.1#ebebe6 D.74:1.1#6a3a2a W.9:1.1#ebebe6', U: ['w6:1.1', 'w6:1.1'], t: '#b58a72', f: GAL, p: [.7, '#b58a72', 'plaster'] }],
  99004063: [781.8, 214.1, 0, WHITE, { g: 3.4, G: 'W.1:1.2#dcdcd6 W.3:1.1#dcdcd6 D.48:1.1#8a4a30 W.68:1.1#dcdcd6 W.9:1.1#dcdcd6', U: ['w5:1.15', 'w5:1.15'], t: ORANGE, f: GAL, p: [1, ORANGE, 'plaster'] }],
  // Neighbourhood centre: grey granite slabs with few openings
  99004061: [776.7, 228.7, 0, '#a5a7a4', { g: 3.8, m: 'fine', G: 'd.2:2.6#4b5155 D.74:1.1#8b8f92 W.88:.9#3a4246', U: ['w5:.8', 'w3:.8'], t: '#9a9c99', f: DARK, w: [[.08, .34, 3.2, '#b9bcbd', 1.6]] }],
};
export const planRowTrisca = W => planTerrace(W, T);
export const rowTrisca = (B, K, W, c) => terrace(B, K, W, c, T);
