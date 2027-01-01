// Upper end of Rúa de San Francisco and Rúa do Val de Deus: corner house with its gable and chimney, Café-Bar Bello, brown stone house, white house with a glazed
// gallery, stone house with a balcony, steps beside them, and the long north-west wing of San Martiño Pinario. From street pictures of 2017, 2023 and 2024 on Mapillary. Rows in the format of terrace.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { coping } from './chapels.js';
import { lineRoof } from './valdedeusroof.js';
import { text } from './lettering.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = '#dddcd6', GRAN = '#8f8371', GREEN = '#2c4a3a', DARK = '#3a342e', W0 = '#e4e3dd', BROWN = '#86796a';
const CORNER = 193117490, ATTIC = 542736475, PINARIO = 2601597, TOP = 276.6;
const band = v => [0, 1, v, v + .22, GRAN, 'ashlar'];
const T = {
  [CORNER]: [[29.1, -251.75, 9.1, WHITE, { g: 3.45, f: GREEN, t: 's', G: 'D.5:1.2#2a4d3a', U: ['w1:.95', 'w1:.95'], p: [1, GRAN, 'ashlar'], a: [band(3.35), band(6.15), [0, .1, 0, 9, GRAN, 'ashlar']] }], [31.8, -255.2, 0, WHITE, { g: 3.45, f: GREEN, t: 's', G: 'W.25:.8 W.68:.95', U: ['wl:.8,.85', 'wl:.8,.85'], at: [[.25, .68], [.25, .68]], p: [1.1, GRAN, 'ashlar'], a: [band(3.35), band(6.15), [.94, 1, 0, 9, GRAN, 'ashlar'], [0, .05, 0, 9, GRAN, 'ashlar']] }],
    [38.8, -256.8, 0, WHITE, { g: 3.45, f: GREEN, t: 's', G: 'D.38:1.2#5d3022 W.72:1', U: ['w1:1.1', 'w2:1.1'], at: [[.35], [.3, .6]], p: [1.1, GRAN, 'ashlar'] }]],
  542736476: [28.5, -247.9, 8.9, '#cfccc5', { g: 3.35, f: W0, t: 's', G: 'O.3:1.25#2a2622 D.8:1.05#3b3029', U: ['lw:1.05,1.1', 'lw:1.05,1.1'], at: [[.28, .76], [.28, .76]], n: [[.03, .6, 2.6, 3.15, '#1d1d1f']], p: [.7, GRAN, 'ashlar'], a: [band(3.25), band(6.05), [.5, .58, .9, 2.3, '#d8c9a8']] }],
  193117484: [27.8, -243.5, 8.8, BROWN, { m: 'ashlar', g: 3.35, f: W0, G: 'W.16:.9#4c4238 D.47:1#4c4238 S.8:1.2#6a5c4e', U: ['w2:1.15', 'w2:1.2'], at: [[.3, .75], [.3, .75]], a: [[0, 1, 3.2, 3.38, GRAN, 'ashlar']] }],
  193117481: [27, -238.7, 9.3, WHITE, { g: 3.6, f: W0, t: 's', G: 'd.22:1.25#dfded8 W.47:1.05#dfded8 d.72:1.05#6b4a30', U: ['l2:1.05', '0'], at: [[.25, .76], []], y: [[.03, .97, 1, 1, '#e6e5df', .55]], p: [.5, GRAN, 'ashlar'] }],
  193117483: [26, -232.4, 9.4, BROWN, { m: 'ashlar', g: 3.5, f: W0, G: 'D.2:1.1#2f2923 D.5:1.1#2f2923 D.82:1.05#2f2923', U: ['www:.95', 'wbw:.95'], y: [] }],
};
// Roofs of the monastery from the map, at the shallow slope of the aerial picture, without the faces of the north-west wing
export const pinarioRoof = o => { if (!o) return null; const v = o.v.slice(), ends = [[47.3, -256.9], [60.9, -260.4]], off = i => ends.some(([x, z]) => Math.hypot(v[i * 3] - x, v[i * 3 + 1] - z) < .3) || v[i * 3 + 2] === 0 && v[i * 3] > 141.1 && v[i * 3 + 1] > -196 && v[i * 3 + 1] < -164.6; for (let i = 2; i < v.length; i += 3) v[i] *= .6; const p = o.p.filter(f => !f.some(off)), E = new Map();
  for (const f of p) f.forEach((a, i) => E.set(a + ' ' + f[(i + 1) % f.length], [a, f[(i + 1) % f.length]])); const open = [...E.values()].filter(([a, b]) => !E.has(b + ' ' + a) && (v[a * 3 + 2] > .01 || v[b * 3 + 2] > .01)), next = new Map(open.map(([a, b]) => [b, a])), starts = [...next.keys()].filter(b => ![...next.values()].includes(b));
  // Close what the removed faces leave open, from one eave point to the other
  for (const s of starts) { const loop = [s]; while (next.has(loop.at(-1)) && loop.length < 20) loop.push(next.get(loop.at(-1))); if (loop.length > 2) for (let i = 1; i < loop.length - 1; i++) p.push([loop[0], loop[i], loop[i + 1]]); } return { v, p }; };
const STEPS = { z0: -259.4, z1: -250.2, lo: 252.1, hi: 254.1, n: 13 };
export function planValDeDeus(W) {
  W.cuts.push({ fine: 10, b: [43.2, -260, 47.4, -250], f: (x, z, y) => x > 43.3 && x < 47.3 && z > STEPS.z0 && z < STEPS.z1 ? Math.min(y, STEPS.lo + (STEPS.hi - STEPS.lo) * (z - STEPS.z0) / (STEPS.z1 - STEPS.z0) - .12) : y });
  W.floors.push((x, z) => x > 43.3 && x < 47.3 && z > STEPS.z0 && z < STEPS.z1 ? STEPS.lo + Math.ceil((z - STEPS.z0) / (STEPS.z1 - STEPS.z0) * STEPS.n) * (STEPS.hi - STEPS.lo) / STEPS.n : null);
  const main = W.buildings.find(b => b.id === PINARIO), r = main.r[0], k = r.findIndex((x, i) => i % 2 === 0 && Math.abs(x - 47.3) < .1 && Math.abs(r[i + 1] + 256.9) < .1), P = [r.slice(k - 2, k), r.slice(k, k + 2), r.slice(k + 2, k + 4), r.slice(k + 4, k + 6)];
  // The north-west wing becomes a building of its own, with its eaves at the height seen in the pictures
  const wing = { ...main, id: 26015970, k: 'old', look: { m: 's', up: 'w', f: 'k', plain: 1 }, h: TOP - main.y, r: [P.flat()], sides: null, fit: 1, done: 1, skip: s => (s.az < -189 || s.bz < -197) && Math.min(s.ax, s.bx) < 55, flush: i => i === 3 }; main.r = [[...r.slice(0, k), ...r.slice(k + 4)], ...main.r.slice(1)]; main.sides = null; lineRoof(wing, P, 2.6); W.buildings.push(wing);
  // Chimneys and skylights of the city map go with the part of the building they stand on
  const inWing = ([x, z]) => z < -196.5 - (55.9 - x) * -.58 && x > 40 && x < 62 && z < -188; for (const list of [W.city.chimney, W.city.skylight]) { const all = list?.[PINARIO]; if (!all) continue; list[wing.id] = all.filter(inWing); list[PINARIO] = all.filter(c => !inWing(c) && !(c[0] > 76 && c[1] < -160 && c[1] > -190)); }
  const at = W.buildings.find(b => b.id === ATTIC); planTerrace(W, T); at.h = 262.6 - at.y; at.fit = at.done = 1; at.look = { m: 'w#d8d6ce', up: 'w', f: 'k', plain: 1 };
  // Gable towards the square: the ridge runs north to south, and the east eave is higher
  const b = W.buildings.find(b => b.id === CORNER), o = b.r[0], s = .44; b.roof = { v: [o[0], o[1], 0, o[2], o[3], 0, o[4], o[5], 0, o[6], o[7], 1.3 / s, o[8], o[9], 1.3 / s, 39, -256.7, 2.9 / s, 36.4, -249.45, 2.9 / s], p: [[1, 2, 5, 6], [0, 1, 6], [3, 4, 6, 5]] }; b.flush = i => i >= 2;
}
export function valDeDeus(B, K, W, c) {
  terrace(B, K, W, c, T); const g0 = W.ground(31.8, -255.2), eave = W.buildings.find(b => b.id === CORNER), e = eave.y + eave.h - g0, IRON = lin('#26272a'), plain = lin(WHITE, .2);
  { // Upper part of the gable with its small window, higher east wall and the chimney
    const f = Frame.wall(B, 43.1, -256, 34.4, -257.5, g0), l = f.length, m = l * .47, P = [[0, e], [l, e], [m, e + 2.9], [0, e + 1.3]]; B.poly('plaster', P.map(p => f.p(...p, 0)), P, plain, f.n); coping(f, [[0, e + 1.3], [m, e + 2.95], [l, e]], -.2, .3, .14, lin('#4c5254')); const u = l * .44; f.box('fine', u - .7, e + .55, 0, u + .7, e + 1.95, .05, lin(GRAN, .3)); f.rect('pane', u - .45, e + .8, u + .45, e + 1.7, .06, lin('#1b1f22')); for (const x of [-.45, 0, .45]) f.box('wood', u + x - .03, e + .8, .06, u + x + .03, e + 1.7, .09, lin(GREEN), ''); K.rod(f, [0, 3.4, .06], [l, 3.3, .06], .04, 'paint', 5, IRON);
    const q = Frame.wall(B, 42.5, -248.7, 43.1, -256, g0), ql = q.length; q.rect('plaster', 0, e - .05, ql, e + 1.3, 0, plain); const h = new Frame(B, [41.7, g0 + e, -253], f.t, f.n); h.box('plaster', -.95, 0, -.8, .95, 4.1, .8, lin('#bdbab1', 1), ''); h.box('plaster', -.8, 4.1, -.65, .8, 6.4, .65, lin('#a9a69c', 1), ''); h.box('roof', -1, 6.4, -.85, 1, 6.55, .85, lin('#b98e74'), ''); }
  { const f = Frame.wall(B, 28.9, -250.6, 28.1, -245.3, W.ground(28.5, -247.9)), s = f.shift(0, 0, .12); text(K, s, 'BELLO', f.length * .2, 2.66, .28, { w: .03, r: .025, c: lin('#e8e6de') }); text(K, s, 'CAFE-BAR', f.length * .23, 3, .1, { w: .02, r: .01, c: lin('#e8e6de') }); }
  { const a = W.buildings.find(b => b.id === ATTIC), t = a.y + a.h, f = Frame.wall(B, 30.5, -250.3, 29.7, -245.2, t - 1.75); for (const u of [1.3, 3.6]) { f.rect('pane', u - .5, .25, u + .5, 1.3, .03, lin('#22262a')); for (const x of [-.5, 0, .5]) f.box('wood', u + x - .04, .25, .02, u + x + .04, 1.3, .07, lin(DARK), ''); } }
  // North-west wing of San Martiño: white windows under slate drip ledges, a small barred row below, cornice, rain pipes
  const pane = (f, u, v, w, h) => { f.box('fine', u - w / 2 - .18, v - .18, 0, u + w / 2 + .18, v + h + .18, .03, lin('#7d7263', .5)); f.rect('glass', u - w / 2, v, u + w / 2, v + h, .035); for (const x of [-1, 0, 1]) f.box('paint', u + x * (w / 2 - .04) - .045, v, .03, u + x * (w / 2 - .04) + .045, v + h, .09, lin(W0), 'b'); for (let i = 0; i <= 4; i++) f.box('paint', u - w / 2, v + (h - .07) * i / 4, .03, u + w / 2, v + (h - .07) * i / 4 + .07, .08, lin(W0), 'b'); f.box('slabs', u - w / 2 - .3, v + h + .26, 0, u + w / 2 + .3, v + h + .36, .3, lin('#4f4c47', 1)); };
  const w = Frame.wall(B, 47.3, -256.9, 42.1, -188.5, 251), n = Frame.wall(B, 60.9, -260.4, 47.3, -256.9, 251), H = TOP - 251, stone = lin('#877b6b', .7);
  for (const f of [w, n]) { const l = f.length; f.rect('ashlar', 0, -2, l, H, 0, stone); f.box('trim', -.35, H - .35, 0, l + .35, H - .1, .35, stone); f.box('trim', -.45, H - .1, 0, l + .45, H + .02, .5, stone); }
  for (let i = 0; i < 29; i++) { const u = 2.2 + i * 2.3; for (const v of [2.55, 5.4, 8.25]) pane(w, u, H - v, .85, v < 3 ? 1.3 : 1.5); if (i % 2) { w.rect('pane', u - .32, H - 10.6, u + .32, H - 9.4, .03, lin('#23282c')); for (const x of [-.16, 0, .16]) w.box('iron', u + x - .012, H - 10.6, .03, u + x + .012, H - 9.4, .06, IRON, 'b'); } if (i % 4 === 0) K.rod(w, [u - 1.15, 1, .12], [u - 1.15, H - .2, .12], .06, 'paint', 6, lin('#4a443e')); }
  for (const [u, v] of [[3, 2.55], [8.6, 2.55], [3, 5.4], [8.6, 5.4], [8.2, 8.9], [3.4, 11.6]]) pane(n, u, H - v, .9, 1.45);
  // Steps from the square up to the lane
{ const { z0, z1, lo, hi, n: N } = STEPS, d = (z1 - z0) / N; for (let i = 0; i < N; i++) { const z = z0 + i * d, f = Frame.wall(B, 43.3, z, 47.3, z, lo + (i + 1) * (hi - lo) / N), g = f.n[2] < 0 ? f : Frame.wall(B, 47.3, z, 43.3, z, lo + (i + 1) * (hi - lo) / N); g.box('ashlar', 0, -1.2, -d - .3, g.length, 0, 0, c, 'bd'); } }
}
