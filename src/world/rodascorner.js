// Upper end of Rúa das Rodas: the long blind side of the former hospital of San Roque with its raised strip of garden, the nursery school with coloured glass and its ramps,
// the hotel on the corner of Praza da Algalia de Abaixo and the three houses below it. From street pictures of 2019, 2023, 2024 and 2026 on Mapillary and the PNOA aerial photograph.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { front, planFronts, row } from './alleruulloa.js';
import { balcony, railing } from './houses.js';
import { sign } from './ruaraina.js';
import { planTerrace, rowsOf, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = '#d9d7d0', LIME = lin('#dddbd4', .35), BARS = '#4d5548', GRAN = '#8f8776', GAL = '#dcdcd7', DARK = '#26302c', IRON = lin('#1d2021'), CONC = lin('#a5a29a', .7);
const HOSPITAL = 2594125, SCHOOL = 192513222, HOTEL = 192521849, Y = 275;
const F = {
  // Small deep windows above a steel door; two storeys of barred windows; the western third stands behind the garden
  long: { id: HOSPITAL, y: Y, e: [[286.8, -281.8], [323.6, -269.6]], top: 14.5, out: .6, v: [[-2, 14.5, 'plaster', LIME]], h: [...[20.8, 25, 29.5].map(u => [u / 38.77, 5.35, .85, .95, 'w', BARS]), [27.5 / 38.77, 1.55, 2.3, 2.5, 'D', '#35545a'], ...row([12.3, 22.8, 28.3, 33.5].map(u => u / 38.77), 7.35, 1.2, 1.9, 'w', BARS), ...row([6.9, 12.3, 22.8, 28.3, 33.5].map(u => u / 38.77), 11.45, 1.2, 1.9, 'w', BARS), ...row([2.6, 4.5].map(u => u / 38.77), 11.1, 1.1, 2.3, 'f', BARS), [9.4 / 38.77, 7.6, .55, .9, 'w', BARS], [9.4 / 38.77, 11.8, .55, .9, 'w', BARS]], b: [[.045, .14, 10.95]] },
  end: { id: HOSPITAL, y: Y, e: [[323.6, -269.6], [326.3, -277.7]], top: 14.5, out: .6, v: [[-2, 14.5, 'plaster', LIME]], h: [3.35, 7.35, 11.45].map(v => [.52, v, 1.35, 1.95, 'w', BARS]), b: [] },
  hotel: { id: HOTEL, y: 275.7, e: [[311.9, -260.1], [297.1, -265.5]], top: 9.5, foot: 1, v: [[-2, 9.5, 'plaster', lin(WHITE, .3)]], h: [...[4, 7.05].map(v => [.1, v, 1.2, 1.85, 'w', '#e6e5e0']), [.34, 7.6, .5, .8, 'w', '#e6e5e0'], ...[4.1, 6.95].map(v => [.47, v, 1, 1.75, 'w', '#e6e5e0']), [.71, 4.6, 1, 1.75, 'w', '#e6e5e0'], [.71, 6.95, 1, 2.15, 'f', '#e6e5e0'], [.26, .6, .9, 1.55, 'D', '#85796b'], [.42, 1.6, .75, .55, 'w', '#4a4038'], [.53, 1.45, .45, .9, 'D', '#85796b'], [.71, 1.55, 1, 2.1, 'D', '#3a2f27'], [.86, 2.3, .5, .85, 'w', '#4a4038']], b: [[.655, .765, 6.8]] }
};
const under = (at, w, v0, v1, c = GRAN) => at.map(u => [u - w / 2, u + w / 2, v0, v1, c, 'ashlar']);
// Corner stones, alternately long and short; s = 0 for the left end of the front
const quoins = (s, L, top) => Array.from({ length: Math.floor(top / .42) }, (_, i) => { const w = (i % 2 ? .95 : .55) / L; return [s ? 1 - w : 0, s ? 1 : w, i * .42, i * .42 + .42, GRAN, 'ashlar']; });
const T = {
  [HOTEL]: [
    [310.7, -255.3, 0, WHITE, { g: 3.3, G: `G.16:2#2b2f2d D.55:1.6#33302a`, U: ['l2:1.2', 'l2:1.2'], at: [[.16, .55], [.16, .55]], t: 's', p: [.6, '#7f858c'], a: [...quoins(1, 9.8, 8.8), ...under([.16, .55], .17, 2.9, 3.6), ...under([.16, .55], .17, 5.6, 6.6)] }]],
  // Gallery above four windows in granite strips
  1235557052: [336, -250.2, 0, WHITE, { g: 2.9, G: 'D.1:.95#2b6044 D.36:.9#5d6a60 D.62:1#2b6044 W.87:.85', U: ['w4:1', '0'], at: [[.12, .37, .62, .87]], t: 's', y: [[0, 1, 1, 1, GAL, .6]], p: [.5, '#a3a29d'], a: under([.37, .62, .87], .18, 2.9, 3.7) }],
  // Old low house with an iron balcony over its whole width
  192521856: [340.9, -247.7, 0, '#bdb6a6', { g: 2.9, G: 'D.28:.85#3b342b W.72:1.05#2b2a26', U: ['w2:.9', 'd2:.95'], at: [[.28, .72], [.28, .72]], t: 's', f: '#c9bd98', a: [...under([.72], .36, 2.1, 3.7), [.93, 1, 0, 8, GRAN, 'ashlar']] }],
  // Taller house: pebble-dashed foot, ironwork and plants
  192521842: [346.7, -244.7, 10.7, WHITE, { g: 3.1, G: 'O.12:.35 D.33:.95#23291f B.7:1.1#3f5f86', U: ['w2:1', 'd2:1.05', 'r2:1.05'], at: [[.35, .7], [.35, .7], [.35, .7]], t: 's', p: [1.9, '#85796f'], a: under([.35, .7], .15, 8, 8.6) }]
};
// Garden strip before the western third, 2.5 m deep; the nursery school's front, measured from its south-eastern corner
const long = (W, B) => Frame.wall(B, 286.8, -281.8, 323.6, -269.6, Y), TOP = 6.1, GARDEN = [3.2, 14.3, 2.5], FRONT = [[324.94, -273.48], [335.7, -271.2]], FLOOR = W => W.ground(333, -269.5) + .95;
// Slabs up to the walls of the ramps
export const schoolSurface = fill => fill([[322, -268.6, 324.6, -272.6, 337, -270, 338.5, -259.5, 326, -263.6]], 'slab');
export function planRodasCorner(W) {
  planFronts(W, F); planTerrace(W, T);
  const s = W.buildings.find(b => b.id === SCHOOL); if (s) { s.skip = () => true; s.roof = null; s.h = FLOOR(W) + 3.5 - s.y; s.fit = s.done = 1; s.flush = () => true; s.chimney = 0; }
  const f = long(W, null); for (let u = GARDEN[0]; u <= GARDEN[1]; u += .35) for (let w = 0; w <= GARDEN[2]; w += .35) { const p = f.p(u, 0, w); W.disc(p[0], p[2], .3); }
  const g = Frame.wall(null, ...FRONT[0], ...FRONT[1], 0); for (let u = 0; u < 11.2; u += .4) for (let w = -2; w <= 2.7; w += .4) { const p = g.p(u, 0, w); W.disc(p[0], p[2], .3); }
}
export function rodasCorner(B, K, W, c) {
  K.c = c; terrace(B, K, W, c, T);
  const f = front(B, K, W, c, F.long, 2594), e = front(B, K, W, c, F.end, 2595), L = f.length, G = lin(GRAN, .5);
  { const h = front(B, K, W, c, F.hotel, 2849), l = h.length, q = lin(GRAN, .5); for (const [u, P] of [[.1, [[3.35, 4], [5.85, 7.05], [8.9, 9.3]]], [.47, [[3.5, 4.1], [5.85, 6.95], [8.7, 9]]], [.71, [[3.7, 4.6], [6.35, 6.8]]]]) for (const [v0, v1] of P) h.box('ashlar', u * l - .78, v0, 0, u * l + .78, v1, .03, q, ''); for (let i = 0; i < 21; i++) h.box('ashlar', 0, i * .42, 0, i % 2 ? .95 : .55, i * .42 + .42, .03, q, ''); h.box('metal', l * .19, 0, .02, l * .19 + .1, 9.3, .12, lin('#c9c8c2'), ''); }
  // Granite pier on the corner with the worn coat of arms, pipes, garden wall
  f.box('ashlar', L - .95, -2, 0, L + .07, 14.3, .07, G, ''); e.box('ashlar', -.07, -2, 0, .6, 14.3, .07, G, ''); e.box('ashlar', e.length - .5, -2, 0, e.length, 14.3, .07, G, ''); f.box('carved', L - .85, 10.6, .07, L - .1, 11.7, .28, G, ''); K.ball(f, L - .47, 11.95, .15, .26, 8, 1);
  for (const u of [14.5, 32]) f.box('metal', u, 0, .03, u + .12, 14.3, .15, lin('#3c3a37'), '');
  { const [a, b, d] = GARDEN, g = f.shift(0, 0, d); g.box('rubble', a, 0, -.45, b, TOP - .5, 0, lin('#8b8474', .8), ''); g.box('ashlar', a, TOP - .5, -.45, b + .05, TOP, .06, G, ''); g.box('ashlar', b - .5, 0, -.45, b + .05, TOP, .05, G, ''); f.box('rubble', b - .35, 0, 0, b, TOP - .5, d - .3, lin('#8b8474', .8), ''); f.box('ashlar', b - .4, TOP - .5, 0, b + .05, TOP, d - .3, G, ''); f.box('rubble', a, 0, 0, a + .35, TOP, d, lin('#8b8474', .8), ''); f.box('leaf', a + .35, TOP - .9, .05, b - .4, TOP - .35, d - .5, lin('#3c4f26'), 'd');
    railing(g, a + .05, b - .02, TOP, -.25, -.19, .85, IRON); const q = new Frame(B, f.p(b - .2, 0, d - .2), f.n.map(v => -v), f.t); railing(q, 0, d - .3, TOP, -.03, .03, .85, IRON); }
  // Nursery school: white canopy, brown framed door, glass in vertical bands of colour on a rubble foot
  if (W.buildings.some(b => b.id === SCHOOL)) { const y = FLOOR(W), g = Frame.wall(B, ...FRONT[0], ...FRONT[1], y), M = g.length, V = lin('#e6e5e0', .15), P = W.buildings.find(b => b.id === SCHOOL).r[0], n = P.length / 2;
    for (let i = 0; i < n; i++) { const a = [P[2 * i], P[2 * i + 1]], b = [P[2 * ((i + 1) % n)], P[2 * ((i + 1) % n) + 1]]; if (Math.hypot(a[0] - b[0], a[1] - b[1]) < .2 || i === 0) continue; const q = Frame.wall(B, ...b, ...a, y); q.rect('plaster', 0, -3, q.length, 3.5, 0, V); }
    g.box('plaster', -.2, 2.65, -4.2, M + .25, 3.5, .45, V, ''); g.box('metal', -.25, 3.5, -4.2, M + .3, 3.6, .5, lin('#6f757a'), ''); g.box('slabs', .2, -.4, -4, M, .02, 2.2, c, ''); g.rect('plaster', 1, 0, M - 4.6, 2.65, -2.2, V); g.rect('glass', M - 4.6, 0, M - 2.9, 2.65, -2.2, [.25, .22, .2, .6]); for (let i = 0; i <= 3; i++) g.box('wood', M - 4.6 + i * .55, 0, -2.2, M - 4.52 + i * .55, 2.65, -2.1, lin('#3f2a20'), ''); g.box('wood', M - 4.6, 2.1, -2.2, M - 2.9, 2.2, -2.1, lin('#3f2a20'), '');
    const bands = ['#2f6b46', '#2c5f9e', '#3f8f57', '#6aa04f', '#c79a33', '#c8552f', '#c9a63a']; bands.forEach((h, i) => { const w = 2.95 / 7; g.box('paint', M - 2.95 + i * w, .6, -.06, M - 2.95 + (i + 1) * w - .02, 2.65, 0, lin(h), ''); }); g.box('rubble', M - 3, -.5, -.3, M, .6, .05, lin('#857a66', .6), ''); const side = new Frame(B, g.p(M - 2.95, 0, -2.2), g.n, g.t.map(v => -v)); ['#2c5f9e', '#3f8f57', '#c8552f', '#2f6b46'].forEach((h, i) => side.box('paint', i * .55, 0, -.05, i * .55 + .53, 2.65, 0, lin(h), ''));
    // Two concrete parapets that follow the ramps up from the corner of the hospital, with tube rails
    for (const [a, b, w, v0, v1] of [[-5.2, 6.2, 2.3, -.95, .35], [2.6, 12.5, 4, -1, .1]]) { const up = u => v0 + (v1 - v0) * (u - a) / (b - a), N = 8; for (let i = 0; i < N; i++) { const p = a + (b - a) * i / N, q = a + (b - a) * (i + 1) / N; B.quad('plaster', g.p(p, -2.4, w), g.p(q, -2.4, w), g.p(q, up(q), w), g.p(p, up(p), w), p, 0, q, 2, CONC, g.n); B.quad('plaster', g.p(p, up(p), w), g.p(q, up(q), w), g.p(q, up(q), w - .22), g.p(p, up(p), w - .22), p, 0, q, .2, CONC, [0, 1, 0]); B.quad('plaster', g.p(q, -2.4, w - .22), g.p(p, -2.4, w - .22), g.p(p, up(p), w - .22), g.p(q, up(q), w - .22), p, 0, q, 2, CONC, g.n.map(v => -v)); K.rod(g, [p, up(p), w - .11], [p, up(p) + .85, w - .11], .02, 'paint', 5, IRON); } for (const r of [.45, .85]) K.rod(g, [a, up(a) + r, w - .11], [b, up(b) + r, w - .11], .025, 'paint', 6, IRON); } }
  // Long balconies of the two houses; sign of the hotel on the corner by the square
  for (const [id, a, z, i, d] of [[192521856, .03, .97, 1, .85], [192521842, .12, .9, 1, .7]]) { const b = W.buildings.find(b => b.id === id); if (!b) continue; const { o: [, , , , o], e: q } = rowsOf(b, T)[0], y = Math.min(W.ground(...q[0]), W.ground(...q[1])), h = Frame.wall(B, ...q[0], ...q[1], y), l = h.length, up = u => { const p = h.p(u, 0, .5); return W.ground(p[0], p[2]) - y; }, g = Math.max(up(0), up(l)) + o.g; balcony(h, a * l, z * l, g + (b.y + b.h - y - g) / o.U.length * i + .12, c, d); }
  { const h = Frame.wall(B, 332.8, -251.9, 324.7, -256.2, W.ground(324.7, -256.5)); sign(K, h, h.length - .1, 3.5, 1.2, .55, '#25282a', [['LINARES', .14, .48, .18], ['PR', .4, .14, .16]], '#a9a69c'); }
}
