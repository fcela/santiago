// Small square where Rúa de Entremuros meets the lane to Algalia de Abaixo, from a walk of February 2019 on Mapillary: white house with grey bands, low yard wall covered in moss with a painted door, old white houses with barred windows,
// waste containers, and a patch of small setts between the slabs. 
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { random, surround } from './houses.js';
import { text } from './lettering.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = '#e3e4e4', OLD = '#d3d1ca', GRAN = '#a39a8a', BAND = '#9b9b9b', FOOT = '#8c8e91', GREEN = '#1f4a3a';
const bands = (...v) => v.map(k => [0, 1, k, k + .2, BAND]);
const T = {
  99091147: [[403.2, -161.35, 0, WHITE, { g: 3.3, G: 'B.82:1.3#dcdcd8', U: ['w1:1', 'w1:1', 'w1:1'], at: [[.5], [.5], [.5]], t: 's', p: [1.25, FOOT], a: [[0, .11, 1.25, 12.9, BAND], ...bands(3.3, 6.5, 9.7), [.63, 1, 0, 1.1, GRAN, 'ashlar']] }],
    [397.9, -161.05, 0, WHITE, { g: 3.3, G: '', U: ['w1:1', 'w1:1', 'w1:1'], at: [[.36], [.36], [.36]], t: 's', p: [1.25, FOOT], a: bands(3.17, 6.37, 9.57) }],
    [405.55, -157.6, 0, WHITE, { g: 3.3, G: 'D.28:1.15#e4e4e0 B.72:1.35#3a3d3e', U: ['b2:1.1', 'b2:1.1', '0'], at: [[.28, .72], [.28, .72], []], t: 's', p: [1.1, FOOT], a: [[.95, 1, 1.1, 12.9, BAND], ...bands(3.3, 6.5)], y: [[.02, .9, 2, 2, '#ecebe6', .6]] }],
    [404, -153.6, 0, WHITE, { g: 3.3, G: '', U: ['w1:.95', 'w1:.95', '0'], at: [[.5], [.5], []], t: 's', p: [1.1, FOOT], a: bands(3.3, 6.5), y: [[.05, .98, 2, 2, '#ecebe6', .6]] }]],
  1255413609: [[384.4, -169.95, 0, OLD, { g: 3.3, G: 'B.23:1.25#5a4a3c B.58:1.35#5a4a3c', U: ['w2:1.1'], at: [[.23, .58]], t: 's', a: [[0, .05, 0, 6, GRAN, 'ashlar'], [.14, .32, 3.15, 4, GRAN, 'ashlar'], [.49, .67, 3.15, 4, GRAN, 'ashlar']] }],
    [388.15, -167.9, 0, OLD, { g: 3.3, G: `D.48:1.55${GREEN}`, U: ['0'], t: 's', p: [.5, FOOT], a: [[.93, 1, 0, 6, GRAN, 'ashlar']] }]],
  192521867: [410.45, -157.45, 0, '#dcdbd6', { g: 3.3, G: `D.4:1.15${GREEN}`, U: ['w2:1.05', 'w2:1.05', 'w2:1.05'], at: [[.38, .68], [.38, .68], [.38, .68]], t: 's', p: [.9, FOOT], w: [[.28, .93, 2.35, '#b5b19c', 1.5]] }],
  1255413610: [382.55, -172.4, 0, OLD, { g: 2.6, G: `G.4:2.1${GREEN}`, U: ['b1:1.5'], at: [[.4]], t: 's' }],
};
export const planMurosquina = W => { planTerrace(W, T); for (const [a, z] of [[[390.4, -166], [394.2, -164.9]], [[394.2, -164.9], [394.2, -161.6]]]) for (let i = 0; i <= 8; i++) W.disc(a[0] + (z[0] - a[0]) * i / 8, a[1] + (z[1] - a[1]) * i / 8, .3); W.disc(403.1, -162, .6); W.disc(404.3, -162.1, .6); };
export const muroSurface = fill => { fill([[394.9, -165.2, 399.6, -166.2, 403.6, -163.9, 403.2, -162.6, 394.9, -162]], 'sett'); fill([[403.9, -140.3, 403.3, -150.4, 414.5, -150, 413.9, -143.3, 424, -142.3, 424, -140.2]], 'sett'); fill([[403.9, -143.2, 413.9, -140.6, 413.9, -141, 403.9, -143.6]], 'slab'); };
export function murosquina(B, K, W, c) {
  terrace(B, K, W, c, T); const R = random(147), stone = lin(GRAN), low = (...p) => Math.min(...p.map(q => W.ground(...q)));
  { // Small square windows on the second floor of the banded house
    const f = Frame.wall(B, 405.3, -161.6, 394.7, -161, low([405, -162.4], [395, -161.8])), L = f.length; for (const k of [4.55, 8.6]) { const h = { u: k - .3, v: 7.75, w: .6, h: .75 }; surround(f, h, stone, .14, .05, true); f.rect('wood', h.u, h.v, h.u + h.w, h.v + h.h, .012, lin('#6b5140')); f.box('wood', h.u + .28, h.v, .012, h.u + .32, h.v + h.h, .03, lin('#57412f'), ''); }
    f.lathe('ashlar', [[.2, -.1], [.2, .55], [.16, .68], [0, .72]], -.05, 0, .1, 10, stone);
    for (const [u, t] of [[.4, .02], [1.55, -.02]]) { const g = f.shift(u, 0, .12), N = lin('#2f6a45'), D = lin('#27573a'); g.box('paint', 0, .22, t, 1.05, 1.05, .75, N, ''); g.box('paint', -.05, 1.05, t - .04, 1.1, 1.13, .82, D, ''); g.box('paint', 0, 1.13, t, 1.05, 1.2, .5, D, ''); for (const q of [.14, .92]) for (const w of [.14, .62]) K.ball(g, q, .1, w, .1); for (const q of [.25, .53, .8]) g.box('paint', q - .03, .3, .75, q + .03, 1, .775, D, ''); } }
  { // Yard wall: dark render under a rounded mossy top, granite door frame towards the square, small shutter towards the lane
    const P = [[394.2, -161.3], [394.2, -164.9], [390.2, -166.25]], y = low(...P.map(([x, z]) => [x + .4, z - .4])), DARK = lin('#6b685c', 1), MOSS = lin('#55602f', 1), FOOTC = lin('#5d6640', 1);
    for (const [a, b] of [[P[1], P[0]], [P[2], P[1]]]) { const g0 = Frame.wall(B, ...b, ...a, y), g = g0.n[0] + g0.n[2] * -1 > 0 ? g0 : Frame.wall(B, ...a, ...b, y), L = g.length; g.rect('plaster', 0, -.6, L, 2.35, 0, DARK); g.rect('plaster', 0, -.6, L, .55, .006, FOOTC);
      const arc = [[0, 2.35], [.05, 2.48], [.02, 2.6], [-.14, 2.7], [-.4, 2.74], [-.62, 2.66]]; for (let i = 1; i < arc.length; i++) { const [w0, v0] = arc[i - 1], [w1, v1] = arc[i]; B.quad('plaster', g.p(0, v0, w0), g.p(L, v0, w0), g.p(L, v1, w1), g.p(0, v1, w1), 0, v0, L, v1, MOSS); }
      if (L < 3.8) { const h = { u: L / 2 - .5, v: .12, w: 1, h: 1.95 }; surround(g, h, stone, .2, .06, false); g.rect('paint', h.u, h.v, h.u + h.w, h.v + h.h, .015, lin('#453f5c')); for (const [u0, v0, u1, v1, k] of [[.1, 1.35, .9, 1.6, '#8f8a4c'], [.08, .8, .92, 1.15, '#a0604e'], [.2, .9, .6, 1.05, '#d99a86'], [.1, .35, .85, .5, '#8f8a4c']]) g.box('paint', h.u + u0, h.v + v0, .015, h.u + u1, h.v + v1, .02, lin(k), ''); g.box('wood', L / 2 - .01, .12, .02, L / 2 + .01, 2.07, .03, lin('#2c2540'), ''); }
      else { const h = { u: L * .5 - .22, v: 1, w: .44, h: .6 }; surround(g, h, stone, .08, .03, false); g.rect('wood', h.u, h.v, h.u + h.w, h.v + h.h, .012, lin('#4a3a30')); } }
    B.poly('roof', [[394.1, -161.3], [394.1, -164.8], [390.3, -166.1], [390.2, -161.4]].map(([x, z]) => [x, y + 2.62, z]), [[0, 0], [3.5, 0], [4, 4], [0, 4]], lin('#8a7f70'), [0, 1, 0]); }
  { // Hanging sign of an office
    const g = Frame.wall(B, 406.75, -170.7, 407.95, -170.7, W.ground(407, -170.7)); g.box('paint', 0, 3.3, -.1, 1.2, 3.85, 0, lin('#17181a'), ''); text(K, g, 'INPAX', .14, 3.5, .22, { w: .012, r: .016, c: lin('#eceded') }); }
}
