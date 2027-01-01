// Rúa da Virxe da Cerca, east side between Rúa das Trompas and the Casa das Pías: eleven houses from street pictures of 2019 to 2026 on Mapillary, among them the hotel with
// its flower balcony, the tall front with glazed bays and the white bar under a gallery. Format of the tables in terrace.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { twig } from './dressing.js';
import { railing, random } from './houses.js';
import { text } from './lettering.js';
import { planTerrace, rowsOf, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, STONE = '#8a7d68', WARM = '#9a8c74', WHITE = '#d9d7cf', GAL = '#e2e3df', BLACK = '#1f2122', GRAN = '#9a8f7c';
const S = {
  485422545: [376.6, 157.9, 8.7, WHITE, { g: 3.3, G: 'd.18:1.2#3a3a26 d.58:1.1#23282a d.86:1.1#23282a', U: ['lrr:1.05', '0'], at: [[.18, .58, .84]], t: 's', p: [.75, '#857b6b'], a: [[0, 1, 3.2, 3.35, GRAN, 'ashlar']], y: [[.01, .99, 1, 1, GAL, .8]], s: 1 }],
  485422546: [379.2, 147.5, 12.4, STONE, { g: 3.4, m: 'ashlar', G: 'D.15:1.3#5a2a22 L.52:1.25 L.84:1.25', U: ['l3:1.05', '0', '0'], at: [[.15, .52, .84]], t: 's', y: [[0, 1, 1, 2, GAL, .8]], s: 1 }],
  485422547: [381.4, 138.5, 9.5, STONE, { g: 3.4, m: 'ashlar', G: 'D.17:1.4#26352f L.56:1.25 L.86:1.25', U: ['l3:1.05', '0'], at: [[.17, .56, .86]], t: 's', y: [[.01, .99, 1, 1, GAL, .75]], s: 1 }],
  485422548: [383.6, 129.6, 10, STONE, { g: 3.4, m: 'ashlar', G: 'L.14:1.05 O.45:1.45#181c1b L.8:1.15', U: ['l3:1.05', 'r3:1.05'], at: [[.16, .48, .82], [.22, .5, .78]], t: 's', s: 1 }],
  485422549: [385.8, 121.1, 10, STONE, { g: 3.4, m: 'ashlar', G: 'd.2:1.05#1f2524 D.68:1.15#191b1b', U: ['ww:1.05', 'ww:1'], at: [[.22, .72], [.22, .7]], t: 's' }],
  485422550: [387.6, 113.8, 9.3, WHITE, { g: 3.1, G: 'B.2:1.05#22272a B.5:1.05#22272a d.8:1.1#1c2022', U: ['l3:1.05', '0'], at: [[.2, .5, .8]], t: 's', f: '#4a4a44', p: [.55, '#8b8172'], y: [[.01, .99, 1, 1, GAL, .85]], s: 1 }],
  202354172: [389.8, 105.4, 12.2, WARM, { g: 3.5, m: 'fine', G: 'd.14:1.3#1b1f20 W.5:1.15 D.88:1#3c463f', U: ['b1:1.1', 'b1:1.1', 'b1:1.1'], at: [[.5], [.5], [.5]], t: 's', y: [[.02, .34, 0, 2, GAL, .7], [.66, .98, 0, 2, GAL, .7]] }],
  204417117: [392.1, 96.9, 9.2, WHITE, { g: 3.1, G: 'O.17:1.25#1b2a26 W.52:1.4#1f2f2a D.88:1.1#1d3a32', U: ['r3:1.15', '0'], at: [[.18, .5, .83]], t: 's', p: [.5, '#8b8172'], y: [[.01, .99, 1, 1, GAL, .85]], s: 1 }],
  485422551: [393.9, 89.8, 8.8, '#8d8f8d', { g: 3.1, m: 'rubble', G: 'D.24:1.15#33302a B.68:2', U: ['w3:.95', 'r3:1'], at: [[.2, .48, .8], [.2, .5, .8]], t: 's', s: 1 }],
  485422552: [396.2, 83, 11.5, WARM, { g: 3.3, m: 'ashlar', G: 'd.24:1.2#1c2226 R.68:2.9#a9acac', U: ['b2:1.05', 'b2:1.05', 'b2:1.05'], at: [[.27, .73], [.27, .73], [.27, .73]], t: 's', k: [[0, .1, '#cfccc2'], [.38, .46, '#cfccc2']] }],
  204417116: [399.2, 75.9, 9.7, STONE, { g: 3.3, m: 'ashlar', G: 'd.2:1.3#e2e2de d.55:1.3#e2e2de L.87:1', U: ['l3:1.05', '0'], at: [[.2, .53, .85]], t: 's', y: [[.01, .99, 1, 1, GAL, .8]] }],
};
export const planVirxeCerca = W => planTerrace(W, S);
export function virxeCerca(B, K, W, c) {
  terrace(B, K, W, c, S); const R = random(548), fine = K.fine, IRON = lin(BLACK), DARK = lin('#26292b');
  const front = (id, go) => { const b = W.buildings.find(b => b.id === id); if (!b) return; const [{ e }] = rowsOf(b, S), y = Math.min(W.ground(...e[0]), W.ground(...e[1])), f = Frame.wall(B, ...e[0], ...e[1], y); go(f, f.length); };
  // Board that stands out from the front on an iron bracket; its two faces look up and down the street
  const board = (f, u, v, w, h, col, draw) => { K.rod(f, [u, v + h + .06, 0], [u, v + h + .06, w + .2], .02, 'iron', 5, IRON); f.box('paint', u - .025, v, .15, u + .025, v + h, .15 + w, lin(col), ''); for (const s of [1, -1]) draw?.(new Frame(B, f.p(u + s * .03, 0, s < 0 ? .15 : .15 + w), f.n.map(x => -x * s), f.t.map(x => x * s))); };
  front(485422548, (f, L) => {
    const u0 = L * .08, u1 = L * .92, v = 6.75, d = .95; f.box('trim', u0, v - .2, 0, u1, v, d, c, 'b'); for (const u of [.15, .38, .62, .85]) f.box('trim', L * u - .12, v - .6, 0, L * u + .12, v - .2, d * .7, c, 'b'); railing(f, u0 + .05, u1 - .05, v, .02, d - .05);
    const F = ['#c2352e', '#cf4a3c', '#b92a3a'].map(h => lin(h)), G = ['#5f7a3e', '#4f6a35', '#6f8446'].map(h => lin(h)); for (let i = 0; i < (fine ? 1500 : 420); i++) { const t = R(), hi = R() < .5, y = v + (hi ? 1.05 : .1) - Math.pow(R(), 1.6) * (hi ? .55 : .75) + R() * .2, red = R() < (hi ? .42 : .22); twig(B, f.p(u0 + (u1 - u0) * t, y, d - .05 + R() * .28), f.t, [0, 1, 0], [f.n[0], .3, f.n[2]], (red ? F : G)[R() * 3 | 0], R, (fine ? .07 : .12) + R() * .05); }
    for (const u of [.27, .63]) { const a = L * u, w = .42; K.rod(f, [a, 2.95, 0], [a, 3.05, w], .022, 'iron', 5, IRON); K.rod(f, [a, 3.05, w], [a, 2.85, w], .015, 'iron', 4, IRON); f.lathe('iron', [[.02, 1.98], [.07, 2.06], [.1, 2.1]], a, 0, w, 6, IRON); f.lathe('pane', [[.1, 2.1], [.19, 2.58]], a, 0, w, 6, [.8, .78, .7, .6]); f.lathe('iron', [[.23, 2.58], [.2, 2.64], [.09, 2.78], [.05, 2.84], [0, 2.9]], a, 0, w, 6, IRON); for (let k = 0; k < 6; k++) { const q = k / 6 * 6.283; K.rod(f, [a + Math.cos(q) * .1, 2.1, w + Math.sin(q) * .1], [a + Math.cos(q) * .19, 2.58, w + Math.sin(q) * .19], .012, 'iron', 4, IRON); } } f.box('paint', L * .71 - .32, 1.7, .01, L * .71 + .32, 2.25, .05, DARK, '');
    f.box('paint', L * .235 - .5, 2, .01, L * .235 - .08, 2.55, .03, lin('#2f7fae'), ''); text(K, f, 'H', L * .235 - .39, 2.2, .24, { w: .035, r: .02, c: lin('#eeeeea') });
    board(f, L - .15, 3.75, .55, 2.2, '#23282b', g => [...'HOTEL'].forEach((q, i) => text(K, g, q, .17, 5.55 - i * .41, .29, { w: .012, r: .02, c: lin('#dfe3e4') }))); board(f, L - .15, 3.15, 1, .42, '#23282b', g => text(K, g, 'VIRXE DA CERCA', .1, 3.3, .085, { w: .01, r: .008, c: lin('#dfe3e4') }));
  });
  front(485422550, f => board(f, .15, 2.75, .8, .42, '#2a2e31', g => text(K, g, 'TRINTA', .1, 2.9, .12, { w: .01, r: .01, c: lin('#e6e6e2') })));
  // Bar with a figure in a yellow coat on its sign
  front(204417117, (f, L) => { const u = L * .33, Y = lin('#c9a92c'), G = lin('#27453a'); K.rod(f, [u, 5.2, 0], [u, 5.2, 1.15], .025, 'iron', 5, IRON); K.rod(f, [u, 3.6, 0], [u, 3.6, 1.15], .025, 'iron', 5, IRON); for (const w of [.3, 1.15]) K.rod(f, [u, 3.6, w], [u, 5.2, w], .018, 'iron', 5, IRON); f.box('paint', u - .02, 4, .55, u + .02, 4.75, .95, Y, ''); f.box('paint', u - .022, 4.75, .62, u + .022, 4.95, .88, G, ''); f.box('paint', u - .022, 3.65, .62, u + .022, 4, .88, G, ''); f.box('paint', u - .03, 3.2, .3, u + .03, 3.5, 1.1, Y, ''); f.box('paint', L * .35 - .32, 1.25, .01, L * .35 + .32, 2.3, .08, G, ''); f.box('paint', L * .35 - .25, 1.32, .08, L * .35 + .25, 2.23, .085, lin('#c9c8bd'), ''); });
  // One balcony runs along the whole upper floor of the rubble house
  front(485422551, (f, L) => { f.box('trim', .1, 5.75, 0, L - .1, 5.9, .8, c, 'b'); railing(f, .12, L - .12, 5.9, .02, .74); });
  front(204417116, (f, L) => { f.box('paint', L * .375 - .3, 1.15, .01, L * .375 + .3, 2.35, .05, DARK, ''); f.box('paint', L * .735 - .22, 1.2, .01, L * .735 + .22, 1.7, .03, lin('#2f7fae'), ''); text(K, f, 'P', L * .735 - .09, 1.33, .26, { w: .035, r: .02, c: lin('#eeeeea') }); });
}
