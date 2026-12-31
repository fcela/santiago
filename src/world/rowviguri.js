// Avenida de Rodríguez de Viguri near Rúa dos Concheiros, and three houses of Rúa da Fonte dos Concheiros, from drives of 2019, 2022 and 2024 on Mapillary.
// Parked cars hide the lower part of the two houses on the east side of the avenue. Rows as in terrace.js; the names of the shops are left out.
import { planTerrace, terrace } from './terrace.js';
const STONE = '#a49d90', BLACK = '#22262a', WHITE = '#e6e6e2', SALMON = '#b98f76';
const T = {
  // West side of the avenue, from the south
  189605696: [965.2, -488.8, 0, '#d3d1cb', { g: 3.7, G: 'M.09:1.05#8c9092 M.25:1.3#8f9291 M.55:3.3#8f9291 M.87:1.2#8f9291', U: ['w3:1.05', 'w3:1.05', 'w3:1.05', 'w3:1.05'], at: [[.17, .52, .86], [.17, .52, .86], [.17, .52, .86], [.17, .52, .86]], t: 's', n: [[.32, .82, 3.0, 3.5, '#b9c6bd']] }],
  189605744: [967, -498.6, 0, '#d5d3ce', { g: 3.5, G: 'S.19:1.7#22262a d.42:1#22262a S.63:1.7#22262a M.91:1#9a9fa0', U: ['w2:1.05', 'w2:1.05', 'w2:1.05', 'w2:1.05'], at: [[.16, .87], [.16, .87], [.16, .87], [.16, .87]], t: 's', y: [[.36, .7, 0, 3, '#c9ccca', .9]], p: [.8, '#a08f7c', 'rubble'], w: [[.03, .8, 2.65, '#2a2927', 1]] }],
  189605743: [969.8, -507.8, 0, '#c9c5bb', { g: 3.7, gc: '#dcdad4', G: 'R.16:2#24272a B.55:2.1#5b3a2b M.93:.95#8c9092', U: ['w3:1.9', 'w3:1.9', 'w3:1.9', 'w3:1.9'], e: [[.27, .4, 0, 3, '#c2b48f', .3, .78], [.6, .73, 0, 3, '#c2b48f', .3, .78]], n: [[.02, .55, 2.95, 3.5, '#dadad6'], [.02, .12, 2.95, 3.5, '#a8322c']], k: [[0, .3, '#b59a70', 0, '#b59a70']] }],
  // East side, from the north: one long white house with granite round the windows
  187718935: [1025.6, -562, 0, WHITE, { g: 3.3, gc: STONE, gm: 'ashlar', G: 'D.14:1.1#4c2c24 B.4:1.2#4c2c24 B.63:1.2#4c2c24 d.87:1.2#6d7376', U: ['w4:1.1', 'w4:1.1'], t: 's' }],
  187718977: [1021.4, -552.5, 0, WHITE, { g: 3.3, gc: STONE, gm: 'ashlar', G: 'd.12:1.2#6d7376 S.42:2.4#22262a S.77:2.2#22262a', U: ['w4:1.1', 'w4:1.1'], t: 's', w: [[.2, .98, 2.55, '#8a2a2e', 1.3]], n: [[.3, .92, 2.8, 3.45, '#dcdedd']] }],
  // Rúa da Fonte dos Concheiros, from the south
  187718962: [[1104.6, -453, 0, '#c3b99d', { g: 3.4, G: 'D.13:1.1#3a4644 G.46:2.6#41504f D.85:1#34302c', U: ['w3:1.05'], t: SALMON, p: [.55, SALMON], a: [[0, 1, 3.4, 3.62, SALMON, 'plaster']] }], [1099, -450, 0, '#cfc09a', { g: 3.4, G: 'W.8:1.1', U: ['w3:1'], t: SALMON }]],
  187718960: [1108, -461, 0, '#dfe2e6', { g: 3.3, G: 'W.24:1.15 W.55:1.05 D.87:1#8f979b', U: ['w3:1.05'], a: [[.08, .24, .15, .5, '#77756f', 'plaster'], [.44, .6, .15, .5, '#77756f', 'plaster']] }],
  187718961: [[1111, -468, 0, '#dedbcd', { g: 3.3, G: 'B.17:1.1 B.45:1.1 M.82:1.15#a3a8a6', U: ['w3:1.1'], t: '#b3ae9f', p: [.8, '#d6cfae'] }], [1107, -472.3, 0, '#c4bc96', { g: 3.3, G: '', U: ['0'] }]],
  // Corner with Rúa de Berlín: block faced in white stone with green glass bays, and the block on pillars finished by 2026, of which the pictures show only the south end
  178582351: [[1039.7, -428.3, 0, '#d9d8d2', { g: 4.2, G: 'F.1:3#22262a F.3:3#22262a D.45:1.1#2b2f30 S.63:2.2#2b2f30 S.86:2#2b2f30', U: ['w3:1.25', 'w3:1.25', 'w3:1.25', 'w3:1.25', 'w3:1.25'], at: [[.24, .58, .8], [.24, .58, .8], [.24, .58, .8], [.24, .58, .8], [.24, .58, .8]], f: '#2f4a44', y: [[.01, .16, 0, 4, '#3d6f63', .6], [.33, .48, 0, 4, '#3d6f63', .6]], w: [[.02, .22, 2.7, '#202224', 1]] }], [1050.4, -430.5, 0, '#aeada7', { g: 4.2, G: '', U: ['0'] }]],
  1319707418: [[1028, -433.7, 14.6, '#dcdddc', { g: 4.2, G: 'F.5:4.6#3a3f41', U: ['w3:.95', 'w3:.95', 'w3:.95', 'w3:.95'], at: [[.2, .5, .82], [.26, .56, .86], [.2, .5, .82], [.26, .56, .86]], f: '#8f9496', P: { at: [[.26, 2.7], [.74, 2.7]], d: 2.6, flat: 1, s: 3.6, c: '#c9cac8' } }], [1018, -449, 0, '#dcdddc', { g: 4.2, G: 'F.12:5#3a3f41 F.35:5#3a3f41 F.62:5#3a3f41 F.87:5#3a3f41', U: ['w10:.95', 'w10:.95', 'w10:.95', 'w10:.95'], f: '#8f9496' }]],
};
// Square between the avenue and the new block: exposed aggregate crossed by bands of smooth concrete, with grass islands beside the avenue
const oval = (x, z, a, b, r) => Array.from({ length: 18 }, (_, i) => { const t = Math.PI * i / 9, u = Math.cos(t) * a, v = Math.sin(t) * b; return [x + u * Math.cos(r) - v * Math.sin(r), z + u * Math.sin(r) + v * Math.cos(r)]; });
export function viguriSurface(line, fill) {
  fill([[[995.4, -467], [1000, -470], [1011.6, -462.6], [1024, -435.6], [1031.4, -432.2], [1028.7, -427.7], [1022, -411.5], [1011, -414.8], [1004, -410], [998.4, -408], [996, -440]].flat()], 'aggregate');
  for (const l of [[999.5, -468.5, 1008, -458, 1016, -445, 1027, -430], [1021, -414, 1012, -436, 1003.5, -463], [996.5, -437, 1026, -430.5]]) line(l, 1.7, 'concrete');
  for (const o of [[999.6, -451, 5, 1.7, 1.5], [1000.8, -425, 5.5, 1.8, 1.5], [1006.5, -443.5, 3.4, 1.5, 1.2]]) fill([oval(...o).flat()], 'grass');
}
export const planViguri = W => planTerrace(W, T);
export const viguri = (B, K, W, c) => terrace(B, K, W, c, T);
