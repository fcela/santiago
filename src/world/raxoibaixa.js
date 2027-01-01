// Small square at the foot of Avenida de Raxoi: the low house with three openings, the stone house with a glazed gallery and the narrow white house with a green foot,
// from panoramas of January 2017 on Mapillary. Openings are given from south to north.
import * as THREE from 'three/webgpu';
import { front, planFronts } from './alleruulloa.js';
import { railing } from './houses.js';
const lin = (h, a = .2) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = '#e6e5e0', LIME = lin('#d9d8d4', .4), BROWN = lin('#94806a', .8), GRAN = lin('#8d7d6a', .6), GREY = lin('#82878b', .7), IRON = lin('#1d2022');
const F = {
  low: { id: 999702750, y: 245, e: [[-55.2, 82.7], [-54.5, 75.5]], top: 4, fc: lin('#8f6f62', .5), v: [[-3, 4, 'plaster', LIME]], ft: [.62, GRAN], h: [[.2, .3, 1.15, 2.75, 'f', '#e0dfda'], [.515, .12, 1.2, 2.95, 'D', '#5a2620'], [.83, .3, 1.15, 2.75, 'f', '#e0dfda']], pipe: .975 },
  side: { id: 999702750, y: 245, e: [[-54.5, 75.5], [-64.4, 74.7]], top: 4, fc: lin('#8f6f62', .5), v: [[-3, 4, 'plaster', LIME]], ft: [.3, GRAN], h: [[.3, 1, 1, 1.5, 'w', WHITE], [.7, 1, 1, 1.5, 'w', WHITE]] },
  stone: { id: 1248684828, y: 244.75, e: [[-55.9, 90], [-55.2, 82.7]], top: 9.75, fc: GRAN, plain: 1, v: [[-3, 9.75, 'ashlar', BROWN]], ft: [1.15, GREY], h: [[.16, 0, 1.05, 2.35, 'D', '#241d1a'], [.57, 1.45, 1.1, 1.75, 'w', WHITE], [.84, 1.45, 1.15, 1.75, 'w', WHITE], [.14, 4.35, 1, 1.75, 'w', WHITE], [.55, 4.35, 1.05, 1.75, 'w', WHITE], [.81, 4.35, 1.15, 1.75, 'w', WHITE]], g: [[.03, .93, 6.75, 9.5, '#cfd0cc']], pipe: .97 },
  white: { id: 1248684831, y: 244.6, e: [[-56.3, 94.9], [-55.9, 90]], top: 8.8, fc: lin('#857564', .5), v: [[-3, 8.8, 'plaster', LIME]], ft: [1.15, lin('#50695a', .7)], h: [[.3, .85, .95, 1.7, 'f', WHITE], [.77, 0, 1, 2.55, 'D', '#22312a'], [.3, 3.2, .95, 2.05, 'f', WHITE], [.77, 3.2, .95, 2.05, 'f', WHITE], [.3, 6.85, .95, 1.5, 'w', '#4d4640'], [.77, 6.85, .95, 1.5, 'w', '#4d4640']], a: [[.3, 5.95, 6.85], [.77, 5.95, 6.85]], pipe: .97 },
};
for (const k of Object.values(F)) k.b = [];
export const planRaxoiBaixa = W => planFronts(W, F);
export function raxoiBaixa(B, K, W, c) {
  K.c = c; Object.values(F).forEach((k, i) => { if (!W.buildings.some(b => b.id === k.id)) return; const g = front(B, K, W, k.fc, k, 1500 + i), L = g.length, [t, col] = k.ft; let u = 0;
    for (const [a, b, v] of [...k.h.filter(h => h[1] < t - .05).map(h => [h[0] * L - h[2] / 2 - .15, h[0] * L + h[2] / 2 + .15, h[1]]).sort((a, b) => a[0] - b[0]), [L, L, 0]]) { if (a > u) g.box('plaster', u, -2.5, 0, a, t, .03, col, ''); if (v > .1) g.box('plaster', a, -2.5, 0, b, v - .15, .03, col, ''); u = Math.max(u, b); }
    for (const [s, v0, v1] of k.a || []) g.box('ashlar', s * L - .62, v0, 0, s * L + .62, v1, .03, GRAN, '');
    if (k === F.low) { g.box('ashlar', L - .35, 0, 0, L, 3.8, .035, GRAN, ''); g.box('trim', .515 * L - .85, -.3, 0, .515 * L + .85, .12, .4, GRAN, ''); for (const s of [.2, .83]) railing(g, s * L - .55, s * L + .55, .32, .02, .08, .75, IRON); }
    if (k === F.stone) { g.box('pane', .16 * L - .52, 2.5, 0, .16 * L + .52, 3.05, .012, [.03, .03, .035, .6], ''); g.box('trim', .16 * L - .68, 3.05, 0, .16 * L + .68, 3.22, .04, GRAN, ''); g.box('pane', .8 * L - .3, .5, 0, .8 * L + .3, .8, .04, [.03, .03, .03, .5], ''); for (const s of [.57, .84]) railing(g, s * L - .55, s * L + .55, 1.45, .02, .08, .4, IRON); let p = [0, 3.75, .05]; for (let i = 1; i <= 6; i++) { const q = [L * i / 6, 3.75 + (i % 2) * .05, .05]; K.rod(g, p, q, .02, 'iron', 3, IRON); p = q; } }
    if (k === F.white) { let p = [0, 5.75, .05]; for (let i = 1; i <= 4; i++) { const q = [L * i / 4, 5.72 + (i % 2) * .05, .05]; K.rod(g, p, q, .03, 'iron', 4, IRON); p = q; } } });
}
