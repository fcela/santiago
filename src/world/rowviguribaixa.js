// Row between Rúa do Home Santo and the avenue up to the roundabout of Rúa do Monte dos Postes, from pictures taken from cars in 2022-2024 (Mapillary): rounded tower with the chemist's, white house, block with dark glazing,
// red block with the café, beige block, slate-clad block and the three light houses south of them. Rows in the format of terrace.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { text } from './lettering.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, rep = (n, s) => Array(n).fill(s), TOWER = 189605688, GLAZED = 1244742544;
const blank = (x, z, c) => [x, z, 0, c, { g: 3, G: '', U: [] }];
const T = {
  189605710: [[1031.8, -666, 15.6, '#d6d3cb', { g: 3.7, f: '#e4e4df', G: 'F.2:1.6 D.42:1#3b3430 F.72:2.4', U: rep(4, 'www:.6,1.1,.6'), at: rep(4, [.17, .5, .84]), w: [[.06, .6, 2.7, '#5c2a22', .9]] }], blank(1022.7, -667.3, '#c6c1b4')],
  [GLAZED]: [[1030.4, -657, 17.6, '#b9a88e', { g: 4, G: 'G.36:4#30353b O.68:1.6#2b2f34 D.87:1.1#b58f55', U: rep(4, '0'), y: [[.07, .93, 0, 3, '#2c3037', .18]] }], blank(1024, -657.8, '#d5d0c6'), blank(1026.4, -652.9, '#d5d0c6')],
  1244742545: [[1014.6, -659, 14, '#b3a28c', { g: 3.5, f: '#2b2d31', G: 'O.14:1.3#222427 G.6:5#26292d', U: rep(4, 'w3:.75'), at: [[.26, .5, .78], [.2, .48, .8], [.2, .48, .8], [.2, .48, .8]] }], blank(1020, -662.9, '#c9c4b8')],
  189605747: [[1028.1, -647.5, 16.2, '#a87d70', { g: 3.9, gc: '#2e2725', f: '#e4e2dc', G: 'd.1:1.5#e6e6e1 F.43:3 F.78:2.8', U: rep(4, 'www:2.1,1.35,1.3'), at: rep(4, [.17, .52, .82]), k: [[0, .2, '#dcdad4']], n: [[.24, .98, 3.05, 3.8, '#54291d']], w: [[.25, .6, 2.75, '#1c1c1e', 1.3], [.62, .97, 2.75, '#1c1c1e', 1.3]] }],
    [1013.1, -650, 0, '#c2c0bc', { g: 1.9, f: '#dddcd6', G: 'B.17:1.2 B.5:1.2 B.83:1.5', U: rep(4, 'w4:1.05'), a: [[.3, 1, .2, 1.8, '#c2a387']] }]],
  189605735: [[1025.1, -638.3, 17.4, '#a39786', { g: 2.9, f: '#e6e5e0', G: 'B.27:2.5 B.58:1.7 D.85:1.3#2b2e31', U: ['rr:1.5,2.9', 'rr:1.5,2.9', 'rr:1.5,2.9', 'ww:1.5,2.9', '0'], at: rep(5, [.27, .69]), y: [[.02, .98, 4, 4, '#e8e8e3', .1]] }],
    [1011.5, -641.1, 0, '#b0a296', { g: 3.4, gc: '#a19e97', t: '#a19e97', f: '#e6e5e0', G: 'd.27:1.6#e6e6e1 F.7:2.4', U: rep(4, 'w2:1.9') }]],
  189605700: [[1021.8, -630, 20.8, '#a2a5a1', { g: 3.5, gc: '#b5ab99', f: '#dfe2e1', G: 'D.12:1#55585a O.3:1.4#2c2e30 G.64:3.6#cdc9bf', U: [...rep(5, 'w2:2.2'), 'w:3.2'], at: [...rep(5, [.2, .6]), [.45]], a: [[.84, 1, 0, 20.8, '#aea28d']], e: [[.05, .35, 0, 4, '#949a97', -.18, .2, 'slabs', .35], [.45, .75, 0, 4, '#949a97', -.18, .2, 'slabs', .35]] }], blank(1011.6, -627.6, '#b5b1a7'), [1007, -633.1, 0, '#8a949e', { m: 'slabs', g: 3.2, gc: '#d3d1c9', f: '#dfe2e1', G: 'F.28:2.8 F.68:2.8', U: rep(6, 'w2:1.8'), at: rep(6, [.28, .7]) }], blank(1017.2, -635.5, '#96604e')],
  1244742543: [[1018.1, -621.5, 16.2, '#cfcdc6', { g: 3.8, f: '#e6e5e0', G: 'D.1:1.1#6a6d6e G.58:4#33384e', U: rep(4, 'ww:.9,1.05'), at: rep(4, [.12, .83]), y: [[.28, .62, 0, 3, '#e2e2dd', .45]], n: [[.26, .97, 3, 3.65, '#e3e6e8']] }]],
  189605723: [[1013.6, -611, 16.7, '#a8a9a2', { g: 3.6, gc: '#d8dbd8', f: '#e8e8e4', p: [.9, '#2f9a87'], G: 'F.11:1.7 O.24:1.1 D.38:.9#9aa09d F.6:2.7 F.86:3', U: rep(4, 'w5:1.05'), n: [[.02, .29, 2.75, 3.3, '#bcd3c4'], [.47, .74, 2.8, 3.35, '#74b086']] }], [996.6, -615.4, 0, '#b4b4ad', { g: 2.8, f: '#e8e8e4', G: 'W.2:1 D.5:1 W.8:1', U: rep(3, 'w4:1') }]],
  189605722: [[1009.5, -601.6, 17.4, '#d2d5d5', { g: 3.8, f: '#e8e8e4', G: 'F.2:1.4 F.5:1.3 R.82:1.6#86ad74', U: rep(4, 'w2:1') }], [993.7, -606.5, 0, '#c8cac8', { g: 2.8, f: '#e8e8e4', G: 'W.5:1', U: rep(3, 'w2:1') }]],
};
export function planViguriBaixa(W) {
  planTerrace(W, T); const b = W.buildings.find(b => b.id === TOWER); b.h = 304 - b.y; b.fit = b.done = 1; b.skip = () => true;
  const g = W.buildings.find(b => b.id === GLAZED); g.roof = null;
}
export function viguriBaixa(B, K, W, c) {
  terrace(B, K, W, c, T); const r = W.buildings.find(b => b.id === TOWER).r[0], P = Array.from({ length: 18 }, (_, i) => [r[(19 - i) * 2], r[(19 - i) * 2 + 1]]), Y = 282.7, TOP = 304;
  const CONC = lin('#a19e96'), WHITE = lin('#dfe1e0'), FRAME = lin('#d9dbda'), DARK = lin('#25282b'), L = [4.3, 7.3, 10.1, 12.9, 15.7, 18.5, 21.3], S = []; let all = 0; for (let i = 0; i < P.length - 1; i++) { const f = Frame.wall(B, ...P[i], ...P[i + 1], Y); S.push([all, f]); all += f.length; }
  const at = u => { let k = S.length - 1; while (k && S[k][0] > u) k--; return S[k][1].shift(u - S[k][0], 0, 0); }, pt = (u, w) => { const p = at(Math.min(u, all - .01)).p(0, 0, w); return [p[0], p[2]]; };
  const arc = (u0, u1, w, f) => { const n = Math.max(2, Math.round((u1 - u0) / 1.1)); for (let i = 0; i < n; i++) { const a = pt(u0 + (u1 - u0) * i / n, i === 0 || w > .2 ? w : w), b = pt(u0 + (u1 - u0) * (i + 1) / n, w), q = Frame.wall(B, ...a, ...b, Y); f(q, q.length, i, n); } };
  for (const [, f] of S) f.rect('plaster', 0, -2, f.length, TOP - Y, 0, CONC);
  for (const [i, j] of [[2, 1], [1, 0], [0, 19]]) { const f = Frame.wall(B, r[i * 2], r[i * 2 + 1], r[j * 2], r[j * 2 + 1], Y), l = f.length; f.rect('plaster', 0, 0, l, TOP - Y, 0, lin('#cbc5b6')); for (let u = .5; u < l; u += .5) f.box('paint', u - .02, .5, 0, u + .02, TOP - Y, .03, lin('#b9b3a4'), ''); }
  const strips = [[.6, 5], [8.3, 14.6], [18.2, 24]].map(([a, b]) => [a, Math.min(b, all - .5)]);
  for (const [a, b] of strips) { // Glazed strips standing out from the second floor up
    arc(a, b, .55, (f, l) => { for (let k = 1; k < 6; k++) { f.rect('plaster', 0, L[k] - .25, l, L[k] + .12, 0, CONC); f.rect('glass', 0, L[k] + .12, l, L[k + 1] - .25, 0, lin('#b9c6ca')); for (const v of [L[k] + .12, L[k] + .85, L[k + 1] - .3]) f.box('paint', 0, v, -.03, l, v + .06, .03, FRAME, ''); for (const u of [0, l]) f.box('paint', u - .035, L[k] + .12, -.03, u + .035, L[k + 1] - .25, .03, FRAME, ''); } f.rect('plaster', 0, L[6] - .25, l, TOP - Y, 0, CONC); });
    for (const u of [a, b]) { const p = at(u), q = p.p(0, 0, 0), e = p.p(0, 0, .56), f = u === a ? Frame.wall(B, q[0], q[2], e[0], e[2], Y) : Frame.wall(B, e[0], e[2], q[0], q[2], Y); f.rect('plaster', 0, L[1] - .25, f.length, TOP - Y, 0, CONC); }
    const A = []; for (let i = 0; i <= 8; i++) A.push(pt(a + (b - a) * i / 8, .56)); for (let i = 0; i < 8; i++) { const c = pt(a + (b - a) * i / 8, 0), d = pt(a + (b - a) * (i + 1) / 8, 0), y = Y + L[1] - .25; for (const q of [[A[i], A[i + 1], d, c], [c, d, A[i + 1], A[i]]]) B.poly('plaster', q.map(([x, z]) => [x, y, z]), [[0, 0], [1, 0], [1, 1], [0, 1]], CONC, [0, -1, 0]); } }
  const pane = (u, v0, v1, w, n = 1) => { const f = at(u); f.box('paint', -w / 2 - .06, v0 - .06, 0, w / 2 + .06, v1 + .06, .05, FRAME, ''); for (let i = 0; i < n; i++) f.rect('glass', -w / 2 + w * i / n + .03, v0, -w / 2 + w * (i + 1) / n - .03, v1, .06, lin('#b9c6ca')); };
  for (const u of [6.6, 16.4]) for (let k = 0; k < 6; k++) pane(u, L[k] + 1, L[k] + 2.1, .75); arc(9, 14, .04, (f, l) => { f.box('paint', 0, L[0] + .8, 0, l, L[0] + 2.35, .03, FRAME, ''); f.rect('glass', .05, L[0] + .86, l - .05, L[0] + 2.29, .05, lin('#b9c6ca')); }); arc(1.2, 4.6, .04, (f, l) => { f.box('paint', 0, L[0] + .8, 0, l, L[0] + 2.35, .03, FRAME, ''); f.rect('glass', .05, L[0] + .86, l - .05, L[0] + 2.29, .05, lin('#b9c6ca')); });
  arc(1, 13.9, .1, (f, l, i) => { f.rect('plaster', 0, -2, l, 3.5, 0, WHITE); if (i > 1 && i < 6) f.box('paint', l / 2 - .2, .8, 0, l / 2 + .2, 3, .02, lin('#39464f'), ''); if (i > 7) f.rect('pane', .03, 1.1, l - .03, 3, .02, lin('#9aa')); if (i === 7) f.box('paint', .1, .5, 0, l - .05, 3, .02, DARK, ''); });
  arc(9.6, 13.9, .14, (f, l) => f.rect('plaster', 0, 3.55, l, 4.5, 0, lin('#b8446a'))); text(K, at(11.1), 'farmacia', 0, 3.08, .34, { w: .13, r: .03, c: DARK }); at(15.9).box('paint', -.8, .7, 0, .8, 3.3, .05, DARK, '');
  { const f = at(7.2), g = lin('#2fd060'); f.box('paint', -.05, 3.4, .1, .05, 4.3, 1, g, ''); f.box('paint', -.05, 3.7, -.05, .05, 4, 1.15, g, ''); }
  { // Setback upper floor of the glazed block: white gables, tile roof, chimneys, glass rail
    const f = Frame.wall(B, 1029.6, -652.6, 1031.25, -661.38, 299.2), l = f.length, V = 2.2, D = 11, M = 5.5, H = 4.6, w0 = -2.2, WALL = lin('#d9d5cb'), TILE = lin('#d39a80'); f.box('plaster', 0, -.1, -6.6, l, .1, .05, lin('#b9a88e'), ''); f.box('plaster', .05, 0, w0 - D, l - .05, V, w0, WALL, 'b');
    const q = (u, v, w) => f.p(u, v, w0 - w); for (const [u, s] of [[.05, -1], [l - .05, 1]]) { const t = [q(u, V, 0), q(u, V, D), q(u, H, M)]; B.poly('plaster', s > 0 ? t : [t[1], t[0], t[2]], [[0, 0], [D, 0], [M, H - V]], WALL, f.t.map(v => v * s)); }
    B.quad('roof', q(-.1, V, -.3), q(l + .1, V, -.3), q(l + .1, H + .05, M), q(-.1, H + .05, M), 0, 0, l, 6, TILE); B.quad('roof', q(l + .1, V, D + .3), q(-.1, V, D + .3), q(-.1, H + .05, M), q(l + .1, H + .05, M), 0, 0, l, 6, TILE); f.box('glass', .2, .1, -.25, l - .2, 1.05, -.22, lin('#cfe0e2'), ''); for (const u of [1, 2.2, l - 2.2, l - 1]) { f.box('plaster', u - .35, V, w0 - 4, u + .35, H + 1, w0 - 3.2, WALL, 'b'); f.box('paint', u - .4, H + 1, w0 - 4.05, u + .4, H + 1.25, w0 - 3.15, DARK, ''); }
    f.box('paint', 2.2, .9, w0, l - 2.2, 2, w0 + .03, DARK, ''); }
  { const f = Frame.wall(B, 1010.92, -604.77, 1008.19, -598.35, W.ground(1011, -602)); f.box('paint', .1, 4, .1, .25, 6.9, .9, lin('#2c62a8'), ''); }
  const sign = (a, b, t, u, v, h, c) => { const y = W.ground((a[0] + b[0]) / 2 + 1, (a[1] + b[1]) / 2), f = Frame.wall(B, ...a, ...b, y); text(K, f.shift(0, 0, .16), t, u, v, h, { w: .03, r: .025, c: lin(c) }); };
  sign([1026.61, -642.36], [1029.6, -652.6], 'EL XALLAS', 5.2, 3.22, .36, '#e9e4d6'); sign([1016.31, -617.25], [1019.97, -625.72], 'GLASSDRIVE', 3.9, 3.14, .34, '#2a3567'); sign([1010.92, -604.77], [1016.31, -617.25], 'MUEBLES DE OCASION', 6.6, 2.96, .2, '#eef3ee');
}
