// Rúa da Trindade, from street panoramas of January 2017 (Mapillary). West side: nos. 4 to 11. East side: a retaining wall of rubble with gardens on top,
// about four metres above the street, and the backs of the houses of Rúa de Raxoi behind them. Format of the tables in terrace.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const IRON = lin('#23292a'), MOSS = lin('#4f544e'), WARM = lin('#837a6a'), BROWN = lin('#6b6558'), DAMP = lin('#58564c'), LEAF = lin('#3d5230'), CEMENT = lin('#a9a79f'), panel = (c, w, v0, v1, m = '#a39a8a') => [c - w / 2, c + w / 2, v0, v1, m, 'ashlar'];
const WEST = {
  1248684829: [[-72.95, 78.2, 6.1, '#e4e4e1', { g: 2.9, G: 'W.42:.8 W.8:.45', U: ['w1:.85'], at: [[.42]], t: '#9aa1a8', p: [.6, '#8f9aa6'], a: [[.93, 1, 0, 6.1, '#8f9aa6']] }], [-68.4, 74.55, 6.1, '#e4e4e1', { g: 2.9, G: 'W.18:1.2#e9e9e5 W.48:1.2#e9e9e5 D.8:1.2#e3e3df', U: ['w2:1'], at: [[.2, .52]], t: '#8f9aa6', p: [.5, '#8f9aa6'], a: [[.94, 1, 0, 6.1, '#8f9aa6']] }]],
  999702749: [-75.7, 145, 5.3, '#dcdad5', { g: 2.7, G: 'W.33:.75 D.64:.95#2b2620', U: ['w1:.95'], at: [[.33]], t: 's', f: '#4a3a30', p: [.8, '#8d9aa5'] }],
  201205341: [-77.85, 70.5, 5.2, '#dddbd5', { g: 2.75, G: 'W.07:1 D.17:1.15#1d2523 W.37:1 D.64:1.1#1d2523 G.85:2.5#1f2423', U: ['w4:1'], at: [[.09, .23, .37, .86]], f: '#2b2826', t: 's', p: [.8, '#7f8488'], a: [panel(.09, .075, 2.8, 3.5), panel(.23, .075, 2.8, 3.5), panel(.37, .075, 2.8, 3.5), panel(.86, .075, 2.8, 3.5), [.48, .515, 3.6, 4.4, '#7d6f5c', 'ashlar'], [.45, .53, 1.2, 2.2, '#e9e8e4']] }],
  1162794662: [-78.65, 82.95, 8.8, '#d3d2ca', { g: 3, G: 'B.27:1 D.76:1.05#1b1c1d', U: ['r2:1', '0'], at: [[.27, .76]], t: '#c4beb4', f: '#dcdad2', gc: '#e3e2e0', y: [[.03, .97, 1, 1, '#d9d6cc', .5]] }],
  1162794663: [-79.9, 91.4, 6.7, '#e3e2e2', { g: 3.1, G: 'B.12:1.15 B.33:1.15 B.61:1.15 D.88:1.35#6b4527', U: ['w4:1.05'], at: [[.12, .33, .61, .88]], t: 's', p: [.8, '#8b8780', 'fine'], a: [.12, .33, .61].flatMap(c => [[c - .075, c + .075, 2.62, 3.95, '#918c85', 'fine']]) }],
  1162794664: [-80.65, 101, 5.2, '#e2e1e2', { g: 2.8, G: 'B.17:.95 D.5:1.35#1c2036 B.83:.95', U: ['w3:1'], at: [[.17, .5, .83]], t: '#e2e1e2', f: '#2a3156', p: [.45, '#8b98a6'] }],
  586412561: [-80.3, 112, 8.6, '#e0dfdb', { g: 3, G: 'D.27:1.25#1c332c B.73:1.35', U: ['r2:1.1', 'w2:1'], t: 's' }],
  586412560: [-80.2, 118, 8.8, '#b7b8cf', { g: 2.9, G: 'O.28:1.35 W.72:1.05', U: ['w2:1', 'w2:1'], at: [[.28, .72], [.28, .72]], t: 's', f: '#35497f', a: [.28, .72].flatMap(c => [panel(c, .22, 3, 3.75), panel(c, .22, 5.95, 6.7)]) }],
  201205073: [-80, 125, 5.4, '#e4e3dd', { g: 2.8, G: 'O.16:2.2 D.8:1.5#1d2b26', U: ['w3:1.05'], at: [[.2, .52, .86]], t: 's', f: '#2c5f4f' }],
};
// Backs of the houses above the gardens: [x, z of the wall, colour, options]; the eave stays where the map of the city has it
const EAST = {
  1248684830: [-73.85, 89.85, '#d9d4c4', { g: 3, G: 'W.3 W.7', U: ['w2:1.2', 'w2:1.2', 'w2:1.2'], f: '#eceae4', a: [[.05, .95, 2.5, 2.7, '#3f6b58']] }],
  999702759: [-71.3, 98.85, '#dcdbd6', { g: 2.8, G: 'W.3 d.7', U: ['0', 'w2:1'], y: [[.06, .94, 1, 1, '#e8e7e2', .4]] }],
  1248684834: [-68.9, 106.5, '#dcdbd6', { g: 2.8, G: 'd.3 W.7', U: ['0', '0'], y: [[.04, .96, 1, 2, '#e8e7e2', .45]] }],
  999702757: [-69.5, 113.5, '#dcdbd6', { g: 2.8, G: 'W.3 d.7', U: ['0', '0'], y: [[.04, .96, 1, 2, '#e4e3de', .45]] }],
  1248684836: [-68.65, 120.1, '#dcdbd6', { g: 2.8, G: 'd.3 W.7', U: ['0', '0'], y: [[.04, .96, 1, 2, '#e8e7e2', .45]] }],
  1248684840: [-67.8, 126.7, '#b79c7c', { g: 2.8, G: 'W.3 W.7', U: ['w2:1', 'b3:1.05'], f: '#e8e7e2' }],
  999702754: [-65.75, 133.2, '#cfc3ad', { g: 2.8, G: 'W.5', U: ['w2:1', 'w2:1'] }],
};
const GONE = new Set([1248684835, 1248684837, 1248684841]); // outlines of the gardens, taken for houses on the map
// Street line of the retaining wall from north to south, the height of its top above the street, and the front of the houses behind the gardens
const WALL = [[-73.6, 82.1], [-74.4, 87], [-75.2, 92.2], [-75.75, 99], [-75.95, 104.5], [-76, 112], [-76, 119], [-75.95, 125], [-75.9, 131], [-75.9, 137], [-75.9, 142.2]], TALL = z => z < 99 ? 4.5 : z < 112 ? 4.5 - (z - 99) * .03 : 4.1 - (z - 112) * .02;
const line = z => { for (let i = 1; i < WALL.length; i++) if (z <= WALL[i][1]) { const [a, b] = [WALL[i - 1], WALL[i]], k = Math.max(0, (z - a[1]) / (b[1] - a[1])); return a[0] + (b[0] - a[0]) * k; } return WALL.at(-1)[0]; };
const back = z => (z < 94.8 ? -72.1 : z < 102.9 ? -71.1 : z < 110.2 ? -68.6 : z < 116.8 ? -69 : z < 123.3 ? -68.2 : z < 130.2 ? -67.5 : z < 136.3 ? -65.4 : -68) + .7;
const top = (W, z) => W.survey(line(z) - 1, z) + TALL(z);
export function planTrindade(W) {
  W.cuts.push({ b: [-76.2, 92.2, -64, 142.3], f: (x, z, h) => { const u = x - line(z); return u < 1 || x > back(z) ? h : h + (top(W, z) - .25 - h) * Math.min(1, (u - 1) / .4); } });
  for (const b of W.buildings) if (GONE.has(b.id)) { b.h = -3; b.roof = null; b.fit = b.done = 1; b.skip = () => true; }
  planTerrace(W, WEST); const eave = new Map(Object.keys(EAST).map(id => [id, W.buildings.find(b => b.id === +id)]).map(([id, b]) => [id, b.y + b.h]));
  for (const id in EAST) { const [x, z, c, o] = EAST[id]; EAST[id] = [x, z, Math.max(5.5, eave.get(id) - W.ground(x - .8, z)), c, o]; } planTerrace(W, EAST);
  for (const id in EAST) { const b = W.buildings.find(b => b.id === +id); b.h = eave.get(id) - b.y; }
  W.buildings.find(b => b.id === 1162794664).flush = i => i === 2;
  for (const t of W.trees) if (t[1] > 92 && t[1] < 142 && t[0] < -72 && t[0] > -77) { t[0] = line(t[1]) + 1.9; t[2] = Math.min(t[2], 5.5); }
}
export function trindade(B, K, W, c) {
  terrace(B, K, W, c, WEST); terrace(B, K, W, c, EAST); parapet(B, K, W, c);
  const seg = (a, b, n, draw) => { for (let i = 0; i < n; i++) { const p = k => [a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]; draw(p(i), p(i + 1)); } };
  for (let i = 1; i < WALL.length; i++) seg(WALL[i - 1], WALL[i], 2, (p, q) => {
    const z = (p[1] + q[1]) / 2, y = Math.min(W.survey(p[0] - 1, p[1]), W.survey(q[0] - 1, q[1])), f = Frame.wall(B, ...p, ...q, y), L = f.length, h = top(W, z) - y, bars = (step, tall, col = IRON) => { for (let u = 0; u < L; u += step) f.box('iron', u - .011, h, -.26, u + .011, h + tall, -.238, col, 'b'); for (const v of [.08, tall - .06]) f.box('iron', 0, h + v, -.265, L, h + v + .035, -.233, col, ''); }, bush = (u0, u1, v, w = .5) => f.box('far', u0, h - .1, -.3 - w, u1, h + v, -.3 + w * .25, LEAF, 'b');
    const stone = z > 125.5 && z < 131.5 ? WARM : z > 131.5 && z < 136.5 ? BROWN : z > 109 && z < 119 ? DAMP : MOSS; f.box('rubble', 0, -1.2, -.5, L, h, 0, stone, 'b'); f.box('rubble', 0, h - .02, -.55, L, h + .08, .05, MOSS, ''); B.poly('far', [f.p(0, h - .1, -.4), f.p(L, h - .1, -.4), f.p(L, h - .1, -2.6), f.p(0, h - .1, -2.6)], [[0, 0], [L, 0], [L, 2.2], [0, 2.2]], LEAF, [0, 1, 0]);
    if (z < 88) bush(L * .1, L * .5, .3); else if (z < 99) { f.box('plaster', 0, h, -.35, L, h + .75, -.1, CEMENT, 'b'); f.box('far', .3, h + .5, -1, L - .5, h + 1.35, -.36, LEAF, 'b'); }
    else if (z < 104.5) { f.box('plaster', 0, h, -.4, .28, h + 1.15, -.12, CEMENT, 'b'); for (const v of [.35, .65, .95]) f.box('iron', 0, h + v, -.28, L, h + v + .04, -.24, lin('#3f7a55'), ''); f.box('paint', .6, h + .08, -.6, L - .5, h + .3, -.3, lin('#a4553c'), 'b'); bush(.7, L - .6, .55, .2); }
    else if (z < 112) { f.box('plaster', 0, h, -.38, .25, h + 1.15, -.12, CEMENT, 'b'); for (let u = .25; u < L; u += .16) f.box('paint', u, h, -.27, Math.min(L, u + .1), h + 1, -.23, lin('#2f4a4d'), 'b'); f.box('paint', .25, h, -.3, L, h + .98, -.27, lin('#28403f'), 'b'); }
    else if (z < 119) { bars(.9, .8); bush(L * .2, L * .8, .35); f.box('far', L * .25, h - .9, 0, L * .7, h + .1, .14, LEAF, 'b'); }
    else if (z < 125) bars(.13, 1.15, lin('#3a6a50'));
    else if (z < 131) { if (z > 129) f.box('ashlar', L - .6, h, -.55, L, h + .75, 0, c, 'b'); }
    else bars(.2, 1, lin('#4d3c30'));
    if (z > 137) f.box('plaster', 0, -.2, 0, L, h - .05, .015, lin('#3b392b'), '');
  });
}
// No. 8: a parapet with two fine lines and a rounded top over each window
function parapet(B, K, W, c) {
  const b = W.buildings.find(b => b.id === 1162794664), y = b.y + b.h, f = Frame.wall(B, -80.5, 105.8, -80.8, 96.3, y), L = f.length, wc = lin('#e2e1e2'), low = lin('#b9b9ba'); f.box('plaster', 0, -.2, -.3, L, .5, .03, wc, 'b'); for (const v of [.12, .3]) f.box('plaster', 0, v, 0, L, v + .04, .06, low, ''); f.box('plaster', 0, .5, -.34, L, .57, .08, wc, '');
  for (const k of [.17, .5, .83]) { const m = k * L, r = .85, P = [[m - r, -.35], [m + r, -.35]]; for (let i = 0; i <= 10; i++) { const x = r - 2 * r * i / 10; P.push([m + x, .62 + .28 * (1 - (x / r) ** 2)]); } B.poly('plaster', P.map(p => f.p(...p, .1)), P, wc, f.n); f.box('plaster', m - r, -.35, 0, m + r, .62, .095, wc, 'f'); for (let i = 0; i < 10; i++) { const p = P[i + 2], q = P[i + 3]; B.quad('plaster', f.p(...p, .1), f.p(...p, -.3), f.p(...q, -.3), f.p(...q, .1), 0, 0, .4, .2, wc, [0, 1, 0]); } }
}
