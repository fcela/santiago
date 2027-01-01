// Upper Rúa de Santa Clara and the lower end of Rúa dos Basquiños: the houses below the level of the pavement with the railing in front, the low corner house between the two streets, the gallery houses after it, the office building with its flight of steps, and the high garden wall of the convent.
// From drives of 2016 to 2024 on Mapillary. Estimated: the height and the top floor of the office building, the houses of the lane behind the corner house where parked cars or the angle hide the ground floor.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { evergreen } from './dressing.js';
import { text } from './lettering.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = '#dfddd6', GRAN = '#a3957c', GREY = '#9c968a', DARK = '#23282a', GREEN = '#24503a', GAL = '#ecebe6', FOOT = '#9a9184', BLUE = '#7f8a92';
const under = (at, w, v0, v1) => at.map(u => [u - w / 2, u + w / 2, v0, v1, GRAN, 'ashlar']), line = (v, h = .18) => [0, 1, v, v + h, GRAN, 'ashlar'];
const T = {
  // West side, from the corner of Rúa dos Loureiros upwards
  541690834: [[367.5, -557.9, 12.2, WHITE, { g: 3.2, G: `W.2:1.2 D.5:1.2${DARK} W.8:1.2`, U: ['r3:1.15', '0', '0'], t: 's', p: [.7, FOOT, 'ashlar'], y: [[0, 1, 1, 2, GAL, .7]], a: [line(2.95)] }], [359.9, -555.3, 0, WHITE, { g: 3.2, G: `W.15:1.2 D.4:1.2${DARK} W.64:1.2 W.87:1.2`, U: ['r4:1.15', '0', '0'], t: 's', p: [.7, FOOT, 'ashlar'], y: [[0, 1, 1, 2, GAL, .7]], a: [line(2.95)] }]],
  541690833: [370.95, -564.75, 9.6, '#d9d3bd', { g: 3.3, G: `D.18:1.2${DARK} F.5:1.3${DARK} F.82:1.3${DARK}`, U: ['r3:1.05', 'r3:1.05'], t: '#e5e1d2', f: '#5a3d38', w: [[.36, .98, 2.7, '#4a3a34', .5]] }],
  541690835: [373.9, -570.55, 7, '#c3c5cc', { g: 3.2, G: 'D.2:1.05#4d6175 D.5:1.05#4d6175 F.8:1.1#3c4a5a', U: ['r3:1.1'], t: '#d3d5da', f: '#39424c', a: [[0, 1, 3, 3.18, '#d3d5da']] }],
  1189004595: [376.8, -576.55, 6.4, '#dcd8ca', { g: 3, G: 'W.2:.95 D.52:1.05#d9d8d2 W.82:.95', U: ['w2:.95'], at: [[.25, .76]], t: 's', f: '#ecebe6', p: [.5, FOOT] }],
  1189004596: [379.9, -583, 6.5, WHITE, { g: 2.9, G: 'W.25:.9 D.76:1.1#3a2b25', U: ['ww:.75,.95'], at: [[.25, .74]], t: 's', f: '#ecebe6', p: [.4, '#8d8a84'], a: under([.74], .2, 3, 3.9) }],
  1189004597: [383, -589.4, 6.4, WHITE, { g: 3, G: 'W.14:1.1#4a3328 D.38:1.1#3a2b25 D.62:1.1#3a2b25 W.87:1.2#4a3328', U: ['w3:1.15'], t: 's', f: '#4a3b30', w: [[.08, .25, 5.25, '#c9bda5', .75], [.41, .59, 5.25, '#c9bda5', .75], [.75, .92, 5.25, '#c9bda5', .75]] }],
  // Store without windows, its plaster coming off
  1189004598: [387, -598.2, 6.7, '#cdc3aa', { g: 3, G: 'B.06:.8 G.86:2.6#6e7270', U: ['0'], t: 's', a: [[.1, .3, .1, 1.1, '#a79a84'], [.34, .52, .1, 1.5, '#b3a78f'], [.56, .76, .1, .9, '#a79a84'], [.45, .7, 1.8, 2.5, '#d9d4c6'], [.1, .2, 4.4, 5.3, '#bdb096'], [.6, .72, 4.6, 5.8, '#bfb39a']] }],
  1189004599: [391.1, -607.45, 6.7, WHITE, { g: 3.1, G: 'F.25:1.15#55504a D.78:1.1#5a3a2a', U: ['w2:1'], at: [[.27, .76]], t: 's', f: '#6b4326', p: [.95, '#75564f'] }],
  1189004600: [394.1, -614.5, 0, WHITE, { g: 3.3, G: 'F.27:1.5#1f3f7a W.53:.8#2f5fa8 D.8:1.8#2a7a4a', U: ['w2:1.05', 'w2:1.05'], at: [[.25, .76], [.25, .76]], t: 's', f: '#ecebe6', a: [line(3.05), line(6.5, .15), [0, .06, 0, 10, GRAN, 'ashlar'], [.94, 1, 0, 10, GRAN, 'ashlar']], n: [[.05, .62, 2.62, 3.05, '#d6dad6']] }],
  1189004602: [399.4, -627.55, 0, WHITE, { g: 2.9, G: `D.25:1${GREEN} W.72:1.1`, U: ['w:1', 'q:3'], t: 's', f: GREEN, w: [[.5, .98, 2.4, '#2f5a3c', .6]] }],
  1189004604: [401.3, -632.9, 0, WHITE, { g: 3.7, G: `D.18:1.2${DARK} D.5:1.2${GREEN} D.82:1.2${GREEN}`, U: ['w3:1.05'], t: 's', f: '#24382f', a: [line(3.5), [0, .05, 0, 8, GRAN, 'ashlar'], [.95, 1, 0, 8, GRAN, 'ashlar']] }],
  // Lane of Rúa do Espírito Santo
  1189004611: [403.6, -639.85, 6.3, '#bdb39b', { g: 3, m: 'ashlar', G: `W.15:.9 D.48:1.2${DARK} W.82:.9`, U: ['w3:.95'], f: GREEN }],
  1189004610: [406.05, -647.15, 6.2, GREY, { g: 3, m: 'rubble', G: 'W.2:.95 D.5:1.1#8b8378 W.82:.95', U: ['w3:.95'], t: 's', f: '#e4e3de' }],
  1189004609: [407.95, -653.4, 6.2, WHITE, { g: 2.9, G: `D.28:1.05${DARK} W.74:1`, U: ['w2:1'], t: 's', f: '#3a3f42', p: [.6, '#8c8f8e'] }],
  1189004608: [409.3, -660.4, 6.3, WHITE, { g: 2.9, G: `B.16:1.15 D.48:1.05${DARK} B.8:.95`, U: ['www:1.05,.6,1'], at: [[.16, .48, .8]], t: 's', f: '#3a3530', p: [.6, '#a9aaa6'], a: under([.16, .8], .16, 2.95, 3.7) }],
  1189004607: [410.3, -667.35, 6.4, WHITE, { g: 2.9, G: `D.25:1.05${DARK} F.72:1.2${DARK}`, U: ['r2:1.15'], f: '#3c4144' }],
  // Low corner house between the two streets
  401315336: [[408.8, -631.5, 6.2, WHITE, { g: 3.1, G: 'D.25:1.15#e4e4e0 F.72:1.3#8d9492', U: ['r2:1.05'], at: [[.25, .72]], t: 's', f: '#ecebe6', p: [1, BLUE], w: [[.53, .92, 2.75, '#1f2124', .7]], a: [line(3), [0, .05, 0, 6.2, GRAN, 'ashlar'], [.95, 1, 0, 6.2, GRAN, 'ashlar']] }],
    [414.95, -634.45, 0, WHITE, { g: 3.1, G: 'B.14:.8 B.38:.8 B.62:.8 B.86:.8', U: ['w4:.75'], t: 's', f: '#3c4144', p: [1.3, BLUE], a: [line(1.3, .12), [0, .03, 0, 6.2, GRAN, 'ashlar']] }], [407.7, -638.5, 0, WHITE, { g: 3.1, G: `W.3:.8 D.7:1${DARK}`, U: ['w3:.8'], t: 's', f: '#3c4144', p: [1.3, BLUE], a: [line(1.3, .12)] }]],
  // West side of Rúa dos Basquiños
  1175376506: [420.55, -642.7, 10.3, '#e1dccb', { g: 3.7, G: `F.2:1.2#9fb5a4 D.5:1.2#2b2521 D.8:1.1${GREEN}`, U: ['r3:1.05', '0'], t: 's', f: '#ecebe6', p: [1.5, GRAN, 'ashlar'], y: [[.02, .98, 1, 1, GAL, .12]], a: [line(3.5, .2), line(7.1, .2), [0, .04, 0, 10.3, GRAN, 'ashlar'], [.96, 1, 0, 10.3, GRAN, 'ashlar']] }],
  1175376507: [425.5, -649.4, 6.4, WHITE, { g: 2.6, G: 'O.2:.75 O.52:.8 D.83:1.1#3f474f', U: ['ww:.6,.8', '0'], at: [[.24, .62], []], f: '#5b6670', a: [[.1, .16, 1.6, 2.2, '#c6c3ba'], [.66, .76, .2, .6, '#b9b5aa']] }],
  1175376508: [429.9, -654.85, 9.9, '#8f8a80', { g: 3.9, m: 'ashlar', G: 'D.15:1.2#35302c B.48:1.6 D.83:1.3#35302c', U: ['0', '0'], y: [[0, 1, 0, 1, GAL, .85]], w: [[.02, .98, 3.05, '#26382f', .5]] }],
  1175376509: [433.5, -659.95, 9.6, '#cfcabd', { g: 3.3, G: 'D.25:1.05#3c4f40 B.74:1.25', U: ['w2:.95', 'w2:.95'], at: [[.25, .74], [.25, .74]], t: '#bdb5a3', f: '#4b5a3f', a: [[.38, .58, .2, 2.4, '#a89b8c'], [.05, .15, 1, 2.6, '#b7ac9c'], [.62, .95, .1, .6, '#a89b8c'], [.4, .6, 4, 4.9, '#dcd9d0'], [.42, .55, 7.2, 8.6, '#bbb2a4']] }],
  1175376515: [437.1, -663.85, 10.1, '#d5c39b', { g: 3.3, m: 'ashlar', G: 'D.2:1#2a4f86 F.68:2#7a4a2a', U: ['l2:1.05', 'l2:1.05'], at: [[.28, .75], [.28, .75]], f: '#2d62a0', w: [[.38, .98, 2.6, '#26417c', .7]] }],
  1175376516: [442, -668.7, 9.5, WHITE, { g: 3.3, G: `F.14:1.3#d9dad6 F.4:1.5#6d3a38 B.66:1 D.87:1.1${DARK}`, U: ['wwww:1.2,1.2,.85,.85', '0'], at: [[.14, .4, .66, .87], []], t: 's', f: '#ecebe6', y: [[.02, .98, 1, 1, GAL, .8]], w: [[.02, .56, 2.6, '#5d2430', .6]], a: [line(3.1, .15), ...under([.14, .4], .17, 3.3, 4.2), ...under([.66, .87], .13, 3.3, 4.2)] }],
  1175376519: [446.6, -673.6, 6.7, WHITE, { g: 3.3, G: `F.34:1.8#c98a2e D.8:1${DARK}`, U: ['w:1.25'], at: [[.45]], t: 's', f: '#ecebe6', w: [[.02, .98, 2.65, '#25282b', .8]] }],
  1175376524: [449.95, -677.2, 7.9, '#aaa294', { g: 2.8, m: 'rubble', G: 'W.25:1.35 W.72:1.35', U: ['w2:.95', 'w2:.85'], at: [[.27, .74], [.27, .74]], t: 's', f: '#ecebe6' }],
  1175376525: [453.3, -680.85, 5.9, WHITE, { g: 2.9, G: `D.24:1${DARK} W.7:1`, U: ['w:.9'], at: [[.6]], t: 's', f: '#4a4038', a: under([.6], .25, 3, 3.7) }],
  1175376526: [456.3, -684.6, 5.8, WHITE, { g: 2.9, G: `F.3:1.5${DARK} F.74:1.2${DARK}`, U: ['w:1'], at: [[.5]], t: 's', f: '#2f2c2a', w: [[.08, .98, 2.45, '#1f6a52', .7]], a: under([.5], .25, 3, 3.7) }],
  // East side
  401315413: [436.95, -648.15, 9.8, '#e2dfd6', { g: 3.2, G: 'D.17:1.15#33403a W.52:1.25 W.84:1.25', U: ['w3:1', 'w3:1'], at: [[.17, .5, .82], [.17, .5, .82]], t: 's', f: '#25424a', p: [.75, GRAN, 'ashlar'] }],
  1175376484: [442.45, -653.2, 9.3, '#dcd7ca', { g: 3.1, G: `D.15:1.05${GREEN} V.5:1.5#39443d D.85:1.05${GREEN}`, U: ['w3:1', 'w3:1'], t: '#e6e2d6', f: '#39443d' }],
  1175376485: [447.65, -657.8, 5.6, '#d9cfb8', { g: 2.9, G: 'D.2:1.05#55463a W.5:.85 D.82:1.1#55463a', U: ['ww:.5,.95'], at: [[.4, .78]], t: 's', f: '#55463a', a: under([.78], .2, 2.9, 3.6) }],
  1175376486: [452.5, -662.1, 5.6, WHITE, { g: 2.9, G: 'W.3:1.15 D.8:1.05#e0dfd9', U: ['w2:1'], at: [[.3, .76]], t: 's', f: '#ecebe6', p: [.5, '#b9b7af'], a: under([.3, .76], .24, 2.75, 3.6) }],
  1175376487: [458.1, -665.2, 5.8, WHITE, { g: 2.9, G: `W.3:1.3 D.75:1.05${DARK}`, U: ['w2:.9'], at: [[.3, .72]], t: 's', f: '#4a4038' }],
  1175376488: [462.1, -670.45, 5.9, WHITE, { g: 2.9, G: `D.2:1${DARK} D.5:1${DARK} W.82:.9`, U: ['w2:.85'], at: [[.28, .76]], t: 's', f: '#ecebe6', p: [.7, '#8d8479'], a: under([.28, .76], .22, 3, 3.7) }],
  // Offices: granite ground floor under white storeys, entrance at the top of a flight of steps
  401315343: [[434.4, -636.4, 13.4, '#dddad0', { g: 4.9, gm: 'ashlar', gc: GREY, G: 'W.18:1.5 W.48:1.9', U: ['www:1.1,1.9,1.1', 'www:1.1,1.9,1.1', 'www:1.1,1.9,1.1'], at: [[.18, .48, .83], [.18, .48, .83], [.18, .48, .83]], t: 's', f: '#ecebe6', a: [[0, 1, 4.65, 4.95, GREY, 'ashlar'], [0, .035, 4.9, 13.4, GREY, 'ashlar'], [.965, 1, 4.9, 13.4, GREY, 'ashlar']] }],
    [440.7, -626.15, 13.4, '#dddad0', { g: 4.9, gm: 'ashlar', gc: GREY, G: 'W.08:1.2 W.25:1.2 W.42:1.2 W.58:1.2 W.75:1.2 W.92:1.2', U: ['w6:1.1', 'w6:1.1', 'w6:1.1'], t: 's', f: '#ecebe6', a: [[0, 1, 4.65, 4.95, GREY, 'ashlar'], [0, .02, 4.9, 13.4, GREY, 'ashlar'], [.98, 1, 4.9, 13.4, GREY, 'ashlar']] }]],
};
// Places measured on the national aerial photograph: the railing at the edge of the pavement, the grass and the shrub behind it, the kerb, the lines of the road, the zebra crossings [from, to, length of the stripes], bollards and waste containers
const RAIL = [[369.6, -554.3], [372.4, -555.4], [375.2, -558.1], [377.8, -564.7], [379.8, -570.4], [382.9, -581], [385.3, -591.6], [387.8, -598.6]], VERGE = [382.5, -581, 379.6, -570.4, 377.6, -564.8, 375, -558.3, 372.3, -555.6, 369.6, -554.5, 370, -556.7, 372, -560.9, 375.3, -566.9, 377.6, -571.5, 380.1, -575.8];
const KERB = [374.6, -556, 377.8, -560.9, 380.8, -568.5, 383.8, -577.7, 387.7, -586.9, 391.8, -596.8, 395.3, -604.9, 399.7, -611.4, 401.1, -615.3], FRONTS = [392, -610, 389.5, -603.8, 384.5, -592.6, 378.3, -579.8, 372.5, -567.8, 365.8, -554.2];
const LINES = [[376.9, -548.5, 381.3, -562.3, 386.2, -576.5, 388.8, -582.5, 393, -591.9, 397.2, -600.4, 405.5, -613], [374.8, -556, 378, -560.9, 381, -568.5, 384, -577.7, 387.9, -586.9, 392, -596.8, 395.6, -604.9, 400, -611.4, 401.4, -615.3], [411.8, -627.5, 420.6, -639], [392.7, -584.2, 400.1, -599.7, 407.3, -610.1, 414.8, -619.9, 420, -626.7]], DASHED = [405.5, -613, 409.9, -619.2, 415.1, -626.4, 419.6, -632.3];
const ZEBRA = [[[402.3, -616.4], [409.9, -628], 2.9], [[422, -640.6], [427.3, -636.6], 3.6], [[421.8, -628.4], [426.4, -634], 2.7], [[374.1, -553.3], [371.3, -548.3], 4.2]];
const POSTS = [[396.5, -590.4], [397.8, -593], [399, -595.4], [410.2, -612.6], [412.2, -615.2], [414.2, -617.8]], BINS = [[407.5, -608.2], [404.7, -603.6], [402.3, -600], [400.9, -597.6]], BUSH = [[376.6, -566], [377.4, -568.2]], MAST = [397, -613.4], DEEP = .45, clamp = v => Math.max(0, Math.min(1, v));
const edge = z => { for (let i = 1; i < RAIL.length; i++) if (z >= RAIL[i][1]) return RAIL[i - 1][0] + (RAIL[i][0] - RAIL[i - 1][0]) * clamp((z - RAIL[i - 1][1]) / (RAIL[i][1] - RAIL[i - 1][1])); return RAIL.at(-1)[0]; };
export const santaClaraSurface = fill => { fill([[...FRONTS, ...KERB]], 'paver'); fill([VERGE], 'grass'); };
export function planSantaClaraAlta(W) {
  W.cuts.push({ fine: 10, b: [364, -600, 389, -554], f(x, z, h) { const d = (edge(z) - x) * .9, wide = .12 + 1.3 * clamp((z + 583) / 4); return d <= 0 ? h : h - DEEP * clamp((-555 - z) / 5) * clamp((z + 599) / 6) * clamp(d / wide); } });
  planTerrace(W, T);
  // The garden wall of the convent is high along the street and low round the back
  const q = W.barriers.find(b => b.k === 'wall' && b.p.length > 7 && Math.hypot(b.p[0] - 401.7, b.p[1] + 592.9) < .3); if (q) { W.barriers.push({ k: 'wall', h: 4.9, tall: 1, m: 'rubble', p: q.p.slice(0, 6) }); q.p = q.p.slice(4); }
  for (let i = 1; i < RAIL.length; i++) for (let k = 0; k <= 30; k++) W.disc(RAIL[i - 1][0] + (RAIL[i][0] - RAIL[i - 1][0]) * k / 30, RAIL[i - 1][1] + (RAIL[i][1] - RAIL[i - 1][1]) * k / 30, .2);
  for (const p of [...POSTS, MAST]) W.disc(...p, .15); for (const p of BINS) W.disc(...p, .8);
  // Beyond the corner house the lines keep their distance from the middle of the road
  const ink = l => W.city.paint.push(Object.assign(l, { all: 1 })), dash = (l, on, gap) => { for (let i = 2; i < l.length; i += 2) { const dx = l[i] - l[i - 2], dz = l[i + 1] - l[i - 1], L = Math.hypot(dx, dz); for (let s = 0; s < L - .5; s += on + gap) { const e = Math.min(L, s + on) / L; ink([l[i - 2] + dx * s / L, l[i - 1] + dz * s / L, l[i - 2] + dx * e, l[i - 1] + dz * e]); } } };
  LINES.forEach(ink); dash(DASHED, 2, 1.6); const road = []; for (const r of W.roads) if (r.n === 'Rúa dos Basquiños') for (let i = 0; i < r.p.length; i += 2) if (r.p[i] > 430) road.push([r.p[i], r.p[i + 1]]); road.sort((a, b) => a[0] - b[0]);
  const side = o => road.flatMap((p, i) => { const a = road[Math.max(0, i - 1)], b = road[Math.min(road.length - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [p[0] - (b[1] - a[1]) / L * o, p[1] + (b[0] - a[0]) / L * o]; }); for (const o of [0, -3.25, 3.25]) ink(side(o));
}
export function santaClaraAlta(B, K, W, c0) {
  terrace(B, K, W, c0, T); const c = lin('#8d8678', .3), IRON = lin('#2b2c2d'), RUST = lin('#6a5548'), PAINT = lin('#e9e8e3'), w0 = new Frame(B, [0, 0, 0], [1, 0, 0], [0, 0, 1]);
  // Kerb under the railing, which holds the pavement above the walk, and the railing of two tubes
  const P = []; RAIL.forEach((q, i) => { if (!i) return; const o = RAIL[i - 1], L = Math.hypot(q[0] - o[0], q[1] - o[1]), n = Math.max(1, Math.round(L / 2)); for (let k = i > 1 ? 1 : 0; k <= n; k++) P.push([o[0] + (q[0] - o[0]) * k / n, o[1] + (q[1] - o[1]) * k / n]); }); const high = p => W.ground(p[0] + .5, p[1] + .25), tube = P.map(p => [p[0], high(p), p[1]]);
  tube.forEach((p, i) => { const up = v => [p[0], p[1] + v, p[2]], o = tube[i - 1]; K.rod(w0, up(-.1), up(1.02), .03, 'iron', 8, RUST); if (!i) return; for (const v of [.55, 1.02]) K.rod(w0, [o[0], o[1] + v, o[2]], up(v), .026, 'iron', 8, RUST); const f = Frame.wall(B, o[0], o[2], p[0], p[2], Math.max(o[1], p[1])); f.box('ashlar', 0, -1.1, -.12, f.length + .01, .05, .12, c, ''); });
  for (const p of BUSH) evergreen(B, p[0], W.ground(...p) - .1, p[1], 1.45, 1.9, lin('#3d5136'));
  // Zebra crossings
  for (const [a, b, l] of ZEBRA) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n = [-t[1], t[0]], q = (s, d) => { const x = a[0] + t[0] * s + n[0] * d, z = a[1] + t[1] * s + n[1] * d; return [x, W.height(x, z) + .02, z]; }; for (let s = 0; s + .5 <= L; s += 1) for (let k = 0; k < 3; k++) { const d = -l / 2 + l * k / 3, e = d + l / 3, Q = [q(s, d), q(s, e), q(s + .5, e), q(s + .5, d)]; B.poly('paint', Q, [[0, 0], [1, 0], [1, 1], [0, 1]], PAINT, [0, 1, 0]); } }
  for (const p of POSTS) { const y = W.ground(...p); K.rod(w0, [p[0], y - .1, p[1]], [p[0], y + 1, p[1]], .045, 'iron', 10, IRON); }
  // Green bell-shaped glass bank and a wheeled container by the convent wall
  BINS.forEach((p, i) => { const f = new Frame(B, [p[0], W.ground(...p), p[1]], [.85, 0, .527], [-.527, 0, .85]), G = lin(i ? '#3f6b50' : '#2f8a45', .1); if (i) { f.box('paint', -.6, .18, -.45, .6, 1.1, .45, G, ''); f.box('paint', -.66, 1.1, -.5, .66, 1.24, .5, G, ''); for (const u of [-.5, .5]) f.box('iron', u - .06, 0, -.3, u + .06, .18, .3, IRON, ''); } else f.lathe('paint', [[.68, 0], [.7, .9], [.62, 1.25], [.4, 1.5], [.05, 1.6]], 0, 0, 0, 20, G); });
  { const y = W.ground(...MAST); K.rod(w0, [MAST[0], y - .1, MAST[1]], [MAST[0], y + 8, MAST[1]], .09, 'metal', 12, lin('#6f7473')); const f = new Frame(B, [MAST[0], y, MAST[1]], [.9, 0, -.44], [-.44, 0, -.9]); f.box('paint', -.1, 3.1, .1, 1.5, 4.5, .24, lin('#4c4f50'), ''); }
  { // Entrance of the offices: steps between granite blocks with balls, white barred door in a deep stone frame, three flagpoles
    const f = Frame.wall(B, 438.1, -641.4, 430.7, -631.4, W.ground(433, -638)), L = f.length, u = .83 * L, N = 6, H = 1.05, top = H + 2.75; for (let i = 0; i < N; i++) f.box('ashlar', u - 1.5, -.5, 0, u + 1.5, H * (i + 1) / N, .6 + (N - 1 - i) * .32, c, '');
    for (const s of [-1, 1]) { const x = u + s * 1.75; f.box('ashlar', x - .25, -.5, 0, x + .25, H + .25, 1.5, c, ''); K.ball(f, x, H + .5, 1.2, .25, 12, .8, c); }
    for (const s of [-1, 1]) f.box('trim', u + s * 1.02 - .2, H, 0, u + s * 1.02 + .2, top + .35, .16, c, ''); f.box('trim', u - 1.22, top, 0, u + 1.22, top + .35, .16, c, ''); f.rect('pane', u - .82, H, u + .82, top, .03, lin('#20282c')); for (const x of [-.82, 0, .82]) f.box('paint', u + x - .05, H, .03, u + x + .05, top, .09, PAINT, ''); for (const v of [H + .05, H + 1, top - .05]) f.box('paint', u - .82, v - .05, .03, u + .82, v + .05, .09, PAINT, ''); for (let x = -.7; x < .75; x += .14) K.rod(f, [u + x, H, .08], [u + x, top, .08], .011, 'iron', 5, PAINT);
    for (let i = 0; i < 3; i++) K.rod(f, [u - 3.2 + i * .55, .2, .9], [u - 3.2 + i * .55, 6.6, .9], .03, 'metal', 8, lin('#c9ccce')); }
  // Lettering of the hotel, the pastry shop, the hairdresser and the café
  { const f = Frame.wall(B, 369.4, -561.7, 372.5, -567.8, W.ground(371, -564.7)), u = f.length - .35; f.box('paint', u - .04, 3.9, .12, u + .04, 7.6, .8, lin('#22242c'), ''); [...'SANTACLARA'].forEach((l, i) => { const g = new Frame(B, f.p(u + .05, 7.25 - i * .35 - (i > 4 ? .15 : 0), .46), [-f.n[0], 0, -f.n[2]], f.t); text(K, g, l, -.09, -.1, .22, { w: .01, r: .014, c: lin('#d9d9d4') }); }); }
  { const f = Frame.wall(B, 438.8, -665.5, 445.2, -671.9, W.ground(442, -668.7)); text(K, f, 'PASTELERIA DOLCYSAL', .55, 2.68, .17, { w: .63, r: .012, c: lin('#e6dcc4') }); }
  { const f = Frame.wall(B, 445.2, -671.9, 448, -675.3, W.ground(446.6, -673.6)); text(K, f, 'CAFE BAR LEIS', .7, 2.72, .18, { w: .83, r: .012, c: lin('#e6e6e0') }); }
}
