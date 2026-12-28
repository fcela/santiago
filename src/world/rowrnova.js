// Rúa Nova from Santa María Salomé down to Cantón do Toural, and the old palace with the arms that closes the street, from street pictures of 2015 and 2017 on Mapillary:
// the east side and the palace stand on arcades of granite columns. Format of the tables in terrace.js; a height of 0 keeps the eave that the map of the city gives.
import * as THREE from 'three/webgpu';
import { railing } from './houses.js';
import { Frame } from '../engine/geometry.js';
import { planTerrace, terrace } from './terrace.js';
const WHITE = '#dddbd3', STONE = '#968c7a', GREY = '#8f887a', WARM = '#a29478', GRAN = '#a39a8a', GREEN = '#23392f', GAL = '#e6e5e0', BROWN = '#4a3026', DARK = '#26241f', SHOP = 'D.2:1.1#33291f S.65:2#33373a';
const joints = (u, top) => { const out = []; for (let v = .5; v < top; v += .62) for (const [a, b] of u) out.push([a, b, v, v + .54, GREY, 'ashlar']); return out; };
const T = {
  // East side from the north
  539870344: [142.1, 273.4, 0, STONE, { g: 3.9, m: 'ashlar', G: 'D.5:1.2#33291f', P: { at: [[.5, 2.7]] }, U: ['r2:1.05', 'w2:1'], t: 's' }],
  539870342: [140.15, 277.3, 0, STONE, { g: 3.8, m: 'ashlar', G: 'S.35:1.4 D.8:.9#33291f', P: { at: [[.27, 1.45], [.74, 1.45]] }, U: ['b2:1.05', 'b2:1.05', 'w2:1'], t: 's' }],
  192526800: [137.1, 283.3, 0, STONE, { g: 3.8, m: 'ashlar', G: 'D.12:1.1#33291f S.4:1.9 D.65:1#33291f S.88:1.6', P: { at: [[.18, 2.2], [.5, 2.2], [.82, 2.2]] }, U: ['b3:1.1', 'b3:1.1', 'w3:1'], t: 's' }],
  539870338: [134, 289.8, 0, STONE, { g: 3.9, m: 'ashlar', G: 'D.3:1.1#33291f W.72:1', P: { at: [[.5, 2.7]] }, U: ['r2:1.1', 'w2:1.05'], t: 's' }],
  539870336: [127.1, 302.7, 0, STONE, { g: 3.8, m: 'ashlar', G: 'D.5:1.2#33291f', P: { at: [[.5, 2.4]] }, U: ['r2:.95', 'b2:.95', 'w2:.9'], t: 's' }],
  1234156214: [125.1, 306.1, 0, WARM, { g: 3.9, m: 'ashlar', G: 'D.55:1.2#26241f', P: { at: [[.5, 2.7]] }, U: ['r2:1.05', 'b2:1', 'w2:.95'], t: 's', f: '#6d7a7e' }],
  1234156213: [122.1, 311.4, 0, WARM, { g: 3.7, m: 'ashlar', G: 'D.2:1.2#33291f S.55:2.2 D.85:1.1#33291f', P: { at: [[.24, 1.75], [.53, 1.75], [.82, 1.75]], s: 2.1 }, U: ['r3:.95', 'r3:.95', '0'], t: 's', y: [[.01, .99, 2, 2, GAL, .35]] }],
  1234156212: [118.7, 317.1, 0, WARM, { g: 3.7, m: 'ashlar', G: SHOP, P: { at: [[.5, 2.7]] }, U: ['r2:.95', '0', '0'], t: 's', y: [[.03, .97, 1, 2, GAL, .6]] }],
  1234156211: [115.6, 321.7, 0, STONE, { g: 3.7, m: 'ashlar', G: SHOP, P: { at: [[.27, 1.9], [.71, 2.2]] }, U: ['r2:1.2', 'b2:1.1', 'w2:1'], t: 's' }],
  539870339: [[109.5, 330.7, 0, WARM, { g: 3.7, m: 'ashlar', G: 'S.12:2.4 D.28:1.1#33291f S.68:2.2 D.84:1.1#33291f', P: { at: [[.085, 1.9], [.235, 1.9], [.66, 1.9], [.81, 1.9]] }, U: ['b6:1.1', 'w6:1.05', 'w6:1.05'], t: 's', a: [[.395, .46, .1, 2.5, '#3a2a22', 'paint'], [.51, .575, .9, 2.4, '#22282b', 'paint']] }], [109.8, 340.3, 0, WARM, { g: 3.7, m: 'ashlar', G: 'W.3:1.1 D.6:1.1#33291f', U: ['r4:1.05', 'w4:1.05', 'w4:1.05'], t: 's' }]],
  // West side from the south: the rusticated corner of Ruela de Entrerrúas, the house with key-pattern balconies, the hostel
  193334515: [111.1, 316, 0, GREY, { g: 3.5, m: 'ashlar', G: 'D.28:1.1#2c2723 d.73:1.15#e6e5e0', U: ['b2:1.05', 'b2:1.05', 'w2:1'], t: 's', a: joints([[0, .12], [.45, .54], [.9, 1]], 13) }],
  1256124452: [114.75, 310, 0, STONE, { g: 3.5, m: 'ashlar', G: 'D.1:1.1#4a2a20 D.4:1.1#4a2a20 S.64:1.3#3b2a20 D.89:1.2#4a2a20', U: ['b3:1.1', 'b3:1.1', 'w3:1'], t: 's' }],
  1256124451: [118.95, 302.7, 13, '#d3cfc3', { g: 3.4, m: 'plaster', gm: 'ashlar', gc: STONE, G: 'D.1:1.1#33291f S.34:1.5#33291f D.6:1.1#33291f D.88:1.2#e6e5e0', U: ['b4:1', 'b4:1', '0'], t: 's', y: [[.01, .99, 2, 2, GAL, .35]] }],
  // Cantón do Toural: low house on four arches, the palace, two narrow houses
  1188578249: [108.2, 346.35, 0, WARM, { g: 4, m: 'ashlar', G: 'D.1:1.1#3a241c S.36:2 S.66:2 D.9:1.1#3a241c', P: { at: [[.14, 1.95], [.38, 1.95], [.62, 1.95], [.86, 1.95]], s: 2.4 }, U: ['r4:1.15'], t: 's' }],
  1188578250: [96.7, 345.35, 0, WARM, { g: 4.3, m: 'ashlar', G: 'D.24:1.7#2a2320 S.5:1.2#7f8a86 D.66:1.6#3a241c D.9:1.1#22201c', P: { at: [[.235, 3.35], [.52, 3.35], [.805, 3.35]], s: 2.3, d: 3, c: '#857c6e' }, U: ['wwrww:1.05', 'wwww:1.05', 'w4:.95'], at: [[.09, .37, .53, .68, .89], [.12, .37, .7, .89], [.14, .38, .7, .9]], t: 's', f: BROWN }],
  1188578251: [88.1, 345.4, 0, STONE, { g: 3.6, m: 'ashlar', G: 'D.5:1.1#22201c', P: { at: [[.5, 1.7]], s: 1.9 }, U: ['r2:.85', 'r2:.85', 'r2:.85'], t: 's' }],
  1188578252: [83.95, 345.45, 0, STONE, { g: 3.7, m: 'ashlar', G: 'S.35:1.6 D.8:1#33291f', P: { at: [[.28, 1.7], [.72, 1.7]] }, U: ['b2:1.1', 'r2:1.05', 'w2:1'], t: 's' }],
};
const BEHIND = new Set([1256124450, 1256124449]); // the same houses as the two thin outlines on the street line
export const planRowRnova = W => { planTerrace(W, T); for (const b of W.buildings) if (BEHIND.has(b.id)) b.fit = b.done = 1; };
export function rowRnova(B, K, W, c) {
  terrace(B, K, W, c, T);
  // The palace: long balcony with weeds on corbels, the arms, and the rail in front of the white attic
  const b = W.buildings.find(b => b.id === 1188578250), e = b.terrace[0].e, y = Math.min(W.ground(...e[0]), W.ground(...e[1])), f = Frame.wall(B, ...e[0], ...e[1], y), L = f.length, H = b.y + b.h - y, lin = h => { const k = new THREE.Color(h); return [k.r, k.g, k.b, 0]; };
  const lift = Math.max(W.ground(...e[0]), W.ground(...e[1])) - y, g = lift + 4.3, S = (H - g) / 3, u0 = .27 * L, u1 = .83 * L, IRON = lin('#3a3530'); K.c = c;
  f.box('trim', u0, g - .02, 0, u1, g + .12, .85, c, ''); railing(f, u0 + .05, u1 - .05, g + .12, .02, .8, .95, IRON, .13); for (let i = 0; i < 4; i++) { const u = u0 + .3 + (u1 - u0 - .6) * i / 3; f.box('trim', u - .16, g - .4, 0, u + .16, g, .6, c, ''); }
  for (let u = u0 + .1; u < u1; u += .42) f.box('leaf' in B ? 'leaf' : 'paint', u, g + .1, .7, u + .3, g + .24, .88, lin('#5d6b3c'), '');
  const m = .535 * L, v = g + S + S * .5; K.relief(f, m - .55, v - .85, m + .55, v + .85, .02, 7); f.box('trim', m - .62, v + .85, 0, m + .62, v + 1, .14, c, '');
  const t = g + 2 * S; f.box('trim', 0, t - .16, 0, L, t + .02, .32, c, ''); railing(f, .1, L - .1, t + .02, .05, .28, .9, IRON, .13); for (const u of [.1, L - .1]) f.box('trim', u - .12, t, .05, u + .12, t + 1.15, .3, c, '');
  let at = 0; for (const p of [.14, .38, .7, .9, 9]) { const u = Math.min(L, p * L - .63); f.box('plaster', at, t + .02, 0, u, H, .012, lin(WHITE), ''); at = p * L + .63; }
}
