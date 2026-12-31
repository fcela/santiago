// Rúa de Arzúa and the corner with Rúa de Tras Santa Clara, from street pictures of February 2025 on Mapillary taken every five metres. Format of the table in terrace.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { planTerrace, terrace } from './terrace.js';
const GAL = '#ebebe6', WHITE = '#dcdbd2', DARK = '#26292b', BASE = '#8d8779', GREY = '#8b8a84', BRICK = '#6e463f', CREAM = '#d9cfb8';
const times = (n, v) => Array(n).fill(v);
// Pieces of a coloured band left between windows centred at the given shares of a front L metres long
const between = (at, wide, L, floors, tone, lo, hi) => { const h = (wide / 2 + .02) / L, cut = [-h, ...at, 1 + h]; return cut.slice(1).map((u, i) => [cut[i] + h, u - h, 0, floors, tone, lo, hi, 'plaster', .012]).filter(([a, b]) => b > a); };
const even = n => Array.from({ length: n }, (_, i) => (i + .5) / n);
// Blocks of flats of the north side: pale walls, bands of a darker colour between the windows of each floor
const flats = (x, z, tone, G, at, wide) => [x, z, 0, '#c6c8c7', { g: 4, G, U: times(3, `w${at.length}:${wide}`), at: times(3, at), t: tone, f: GAL, p: [1, '#8d9191', 'plaster'], e: between(at, wide, 15.9, 2, tone, .25, .61), a: [[0, 1, 3.7, 4, '#a5a9a9']] }];
const T = {
  // South end: grey corner block with a stack of glazed bays, then the houses up the hill
  1190015476: [
    [495.2, -521, 0, '#a9a59d', { g: 3.4, G: 'W.52:1#ebebe6 D.8:1#3a2c25', U: ['w1:1', 'b1:1', 'b1:1'], at: times(3, [.72]), t: '#a9a59d', f: GAL, p: [1.1, '#85827b', 'plaster'], e: [[0, 1, 0, 2, '#8d8a83', 0, .2, 'plaster', .02]] }],
    [490.9, -525.8, 0, '#b3aca0', { g: 3.4, G: 'L.5:1.2#ebebe6', U: times(3, 'w1:1'), t: '#b3aca0', f: GAL, p: [1.1, '#85827b', 'plaster'], y: [[.02, .98, 0, 2, GAL, .55]] }],
    [492.2, -528.2, 0, '#b3aca0', { g: 3.4, G: 'D.5:1#24282c', U: times(3, 'w1:.7'), t: '#b3aca0', f: GAL, p: [1.1, '#85827b', 'plaster'] }]],
  1190015475: [493.3, -533.3, 0, WHITE, { g: 3.7, G: 'D.14:.95#3a3630 L.5:1#d5d6d2 L.83:1#d5d6d2', U: ['wrw:.95', 'wrw:.95'], t: '#a89f90', f: '#d5d6d2', p: [1, '#a5a49d', 'fine'] }],
  1190015474: [494.7, -539.5, 7.3, '#b3a797', { g: 3.4, G: 'D.28:.95#24282c L.74:1.1#ebebe6', U: ['wb:1.05'], t: '#77736b', f: GAL, p: [1, '#5d7078', 'plaster'] }],
  401315400: [
    [495.8, -544.7, 7.2, '#bbb0a3', { g: 3.4, G: 'L.24:1#3b3a38 D.72:1#5a554d', U: ['br:1'], t: '#77736b', f: '#5a554d', p: [.5, '#a89786', 'plaster'] }],
    [502.4, -546.2, 0, '#bbb0a3', { g: 3.4, G: '', U: ['0'] }]],
  // Pinkish house whose side is clad in corrugated sheet above a dark rubble foot
  401315424: [
    [498.8, -557.5, 10.7, '#b8a99e', { g: 3.9, G: 'D.22:.95#e4e4de W.52:.9#ebebe6 W.82:1.1#ebebe6', U: ['w3:1', 'w3:1'], t: '#806259', f: GAL, p: [1, '#9f8b80', 'plaster'] }],
    [503.6, -552.7, 0, '#7b7c7a', { g: 3, gc: '#5d5a51', gm: 'rubble', G: '', U: ['0'], e: Array.from({ length: 40 }, (_, i) => [(i + .1) / 40, (i + .5) / 40, 0, 0, '#686a69', 0, 1, 'plaster', .03]) }]],
  1190015471: [500.2, -564, 10.2, '#dedfdc', { g: 3.7, G: 'D.25:1#b9bcbc B.73:1#3b3a38', U: ['b2:.95', 'b2:.95'], t: '#a0907c', f: GAL, p: [.9, '#b3a58f', 'fine'] }],
  // Worn house with ochre woodwork
  1190015473: [501.6, -570.3, 7, '#9c918b', { g: 3.5, G: 'D.17:.95#3a3128 L.5:.95#8f7040 L.83:.95#8f7040', U: ['w3:.95'], t: '#8a6c3e', f: '#7d837a', p: [.7, '#7d786f', 'plaster'], a: [[.3, .37, .8, 2.1, '#b6b0a8'], [.62, .7, 3.6, 4.3, '#b3aba3'], [.9, 1, 4.6, 5.6, '#857b76'], [0, .06, 4.2, 6, '#857b76']] }],
  1190015472: [503.3, -578, 0, '#c6b285', { g: 3.7, G: 'L.17:.95#e8e8e4 L.46:.95#e8e8e4 D.8:1.1#c9cbc9', U: ['bbr:.95', 'w3:.95'], t: '#e6e4da', f: GAL, p: [1.1, '#c4b9a4', 'fine'] }],
  // Cream block with panels of red brick between the windows
  1190015456: [
    [507.6, -596.7, 0, CREAM, { g: 4.1, G: 'M.08:2.3#8d9191 B.25:1#3b3a38 D.37:1#8a8c8a D.46:1#6d6f6d R.8:3.2#2f282b', U: times(2, 'w6:1.55'), t: CREAM, f: GAL, p: [1, '#7f8488', 'plaster'], e: between(even(6), 1.55, 17.4, 1, BRICK, .24, .59), a: [[.02, .035, .4, 2.2, '#b8302a'], [.13, .145, .4, 2.2, '#b8302a']] }],
    [507.2, -587.9, 0, CREAM, { g: 4.1, G: 'R.5:2.1#2f282b', U: times(2, 'w1:1.4'), t: CREAM, f: GAL, p: [1, '#7f8488', 'plaster'], e: between([.5], 1.4, 3, 1, BRICK, .24, .59) }]],
  1190015455: [511, -611.9, 0, '#b4b5b0', { g: 3.9, G: 'W.1:1.2#ebebe6 W.28:1.2#ebebe6 W.48:1.2#ebebe6 W.67:1.1#ebebe6 M.88:1.6#a9acaa', U: times(2, 'w5:1.05'), t: '#868b8d', f: GAL, p: [.8, '#878984', 'plaster'], a: [[.35, .4, 4.3, 5.5, '#a3a49e'], [.58, .62, 7.2, 8.6, '#c5c5bf'], [.8, .84, 5, 7, '#c5c5bf']] }],
  // South side of the upper street, facing north
  1190015454: [522.1, -620.9, 0, '#a6a6a2', { g: 3.7, G: 'W.18:1.4#ebebe6 M.68:2#9b9e9d', U: times(2, 'w2:1.7'), t: '#a6a6a2', f: GAL, p: [.7, '#8a8a86', 'plaster'] }],
  1190015453: [530, -622.7, 0, '#7d5c4b', { g: 3.7, G: 'D.17:.95#26241f B.5:1.3#ebebe6 D.84:.95#e4e4de', U: times(2, 'w3:1'), t: '#b8ab97', f: GAL, p: [.6, '#8c7e6d', 'plaster'], a: [[0, 1, 3.55, 3.75, '#b8ab97'], [0, 1, 7.6, 7.8, '#b8ab97']] }],
  1190015452: [538.1, -624.6, 0, '#8d8078', { g: 3.6, G: 'O.13:1#1f1f1f G.45:2.6#dfe0dc M.83:1.6#b8803c', U: times(2, 'w3:.95'), t: '#7d6b61', f: GAL, a: [[0, 1, 3.45, 3.6, '#6f6a66'], [0, 1, 7.1, 7.25, '#6f6a66']] }],
  // Walled yard: old rubble with blocked openings
  1253983245: [545.9, -626.5, 3.4, '#6f6a60', { g: 3.4, m: 'rubble', G: '', U: [], a: [[.1, .22, .2, 2.4, '#8d8078'], [.5, .62, .2, 2.4, '#867a72']] }],
  401315397: [
    [553.4, -628.3, 0, '#a99a8d', { g: 3.7, gc: '#85746a', G: 'B.18:1#ebebe6 B.5:1#ebebe6 D.84:1#4a3a32', U: ['w3:1'], t: '#7f594b', f: GAL }]],
  1190015449: [561, -630, 0, '#ab9b92', { g: 3.4, G: 'D.2:1#4a3a32 W.5:1#ebebe6 W.82:1#ebebe6', U: times(2, 'w3:1'), t: '#8a6a5c', f: GAL }],
  // North side
  1190015446: flats(513.6, -630.9, '#888e8e', 'G.27:2.9#8f9493 d.53:1.3#a9adac', [.13, .3, .47, .65, .8, .92], 1.35),
  1190015445: flats(529.1, -634.3, '#a59689', 'D.3:1.1#7f8583 d.5:1.2#a9adac W.68:1.4#26292b G.85:2.4#6d6a66', [.08, .22, .36, .5, .64, .78, .92], 1.2),
  1190015444: [
    [542.3, -637.2, 0, '#ddcfae', { g: 1.7, G: 'W.75:.8#26292b', gc: '#7d8187', U: times(4, 'w4:1.15'), t: '#ddcfae', f: GAL, e: [[0, 1, 0, 3, '#7d8187', -.12, .26, 'plaster', .02]] }],
    [548.6, -642.8, 0, '#ddcfae', { g: 1.7, G: '', gc: '#7d8187', U: ['w3:1.1', ...times(3, 'bww:1.1')], t: '#ddcfae', f: GAL, e: [[0, 1, 0, 3, '#7d8187', -.12, .26, 'plaster', .02]] }]],
  // Curved run of flats: cement ribs, pale panels, and columns of glazed bays
  1190015447: [503.6, -627.6, 0, '#cbc7bb', { g: 4, G: 'd.5:1.6#b5b2a4', U: times(4, 'w1:1.5'), t: '#cbc7bb', f: GAL, e: [[0, .09, 0, 3, GREY, 0, 1, 'plaster', .12], [.91, 1, 0, 3, GREY, 0, 1, 'plaster', .12]] }],
  1190015448: [
    [498.4, -619.3, 0, '#cbc7bb', { g: 4, gc: '#5f4c45', G: 'S.12:2.6#5a5f60 M.32:2.2#6b4038 S.55:2.8#5a5f60 G.8:2.6#4f6f86', U: times(4, 'w7:1.5'), t: '#cbc7bb', f: GAL, y: [[.15, .275, 0, 3, GAL, .12], [.58, .705, 0, 3, GAL, .12]], e: Array.from({ length: 8 }, (_, i) => [Math.max(0, i / 7 - .012), Math.min(1, i / 7 + .012), 0, 3, GREY, 0, 1, 'plaster', .14]) }],
    [488.6, -615.3, 0, '#55575a', { g: 4, G: '', U: ['0'] }]]
};
const GATE = [[488.9, -559.9], [488.3, -557.5]], near = (q, x, z) => { for (let i = 0; i < q.p.length; i += 2) if (Math.hypot(q.p[i] - x, q.p[i + 1] - z) < .4) return i; return -1; };
// Roadway with its parking strip, a line shifted from the middle of the mapped street towards the convent
const ROAD = [484.4, -517.6, 487, -528.3, 492.3, -549.6, 494.5, -558.4, 501.6, -587.1, 504.6, -599.8, 508.8, -617.9, 511, -621.2, 516.5, -623.3, 544.5, -629.8];
export const arzuaRoad = ROAD.flatMap((_, i) => { if (i % 2) return []; const a = Math.max(0, i - 2), b = Math.min(ROAD.length - 2, i + 2), dx = ROAD[b] - ROAD[a], dz = ROAD[b + 1] - ROAD[a + 1], l = Math.hypot(dx, dz); return [ROAD[i] + dz / l * .9, ROAD[i + 1] - dx / l * .9]; });
// Pavement on the convent's side, as wide as the wall and the kerb leave it
export const arzuaPavement = [545, -634.9, 541.2, -633.9, 509.9, -627.3, 507.9, -626.8, 505.7, -625.9, 504.5, -624.6, 503.7, -622.6, 499.1, -604.5, 498.8, -600.9, 498.2, -597.1, 490.3, -561.4, 489.9, -559.6, 483.5, -529.1, 482.3, -523.4];
// The convent of Santa Clara is closed towards both streets by a tall rubble wall, with a wide gateway in it
export function planRowArzua(W) {
  planTerrace(W, T); const q = W.barriers.find(q => near(q, 494.3, -588.3) >= 0 && near(q, 481.7, -523.7) >= 0); if (!q) return; const a = near(q, 494.3, -588.3), g = near(q, ...GATE[0]), h = near(q, ...GATE[1]), p = q.p, tall = { k: 'wall', h: 4.4, m: 'rubble', tall: 1 };
  W.barriers = [...W.barriers.filter(o => o !== q), { ...q, p: p.slice(0, a + 2) }, { ...tall, p: p.slice(a, g + 2) }, { ...tall, p: p.slice(h) }];
}
const lin = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b, .4]; };
export function rowArzua(B, K, W, c) {
  terrace(B, K, W, c, T); const f = Frame.wall(B, ...GATE[0], ...GATE[1], W.ground(490.5, -559)), L = f.length, k = lin('#92918c'); for (const [a, b, v] of [[-.5, .1, -.4], [L - .1, L + .5, -.4], [.1, L - .1, 3.4]]) f.box('plaster', a, v, -.35, b, 4.3, .3, k, ''); f.box('paint', .1, 0, -.1, L - .1, 3.4, -.04, lin('#7d8b99'), ''); for (let u = .35; u < L - .1; u += .3) f.box('paint', u, 0, -.04, u + .02, 3.4, -.025, lin('#5f6c79'), '');
}
