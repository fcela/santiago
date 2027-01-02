// Corner of Rúa da Algalia de Arriba and Rúa de San Miguel dos Agros, with the passage between the two corner houses: the granite front with two shutters, the cream side wall, the white house
// with the long balcony on stone brackets, the granite house beside Casa Gótica and the white one opposite. From street pictures of 2015, 2019 and 2026 on Mapillary. Tables as in terrace.js.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { railing } from './houses.js';
import { planTerrace, rowsOf, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, STONE = '#948a77', GRAN = '#8f8674', WHITE = '#dddcd6', CREAM = '#d8d4c2', DARK = '#26282a', RED = '#6a3a34', SHUT = '#3b3c3e', IRON = lin('#26292b', .2);
const SHUTTERS = 193316536, CAFE = 193316510, SIDE = 193316562, WHITEHOUSE = 193316556, STONEHOUSE = 1234643636, BALCONY = 539527187;
const stone = (u0, u1, v0, v1, c = GRAN) => [u0, u1, v0, v1, c, 'ashlar'];
const T = {
  [SHUTTERS]: [
    [253.3, -158.5, 7.4, WHITE, { g: 3.7, gm: 'ashlar', gc: STONE, G: `R.24:1.15${SHUT} R.56:1.75${SHUT}`, U: ['w2:.95'], at: [[.24, .56]], t: 's', f: DARK, a: [stone(0, .1, 3.7, 7.4), stone(.37, .41, 3.7, 7.4), stone(.74, 1, 3.7, 7.4)], n: [[.14, .345, 2.5, 2.85, '#deddd6'], [.4, .72, 2.5, 2.85, '#deddd6']] }],
    [250.1, -156, 7.4, '#a5a39b', { g: 3.3, G: '', U: ['0'] }],
    [249.8, -161.5, 7.4, CREAM, { g: 3.3, G: 'D.84:1#4a4138', U: ['w2:1'], at: [[.3, .66]], t: 's', f: WHITE, a: [stone(.1, .2, .1, 1.1), stone(.23, .37, 2.75, 4.35), stone(.45, .56, 2.55, 2.95), [.45, .56, .05, 2.55, '#c9c5b3', 'plaster'], stone(.62, .7, .1, .95), stone(.59, .73, 3, 4.35)] }]],
  [CAFE]: [
    [242.6, -162, 0, STONE, { g: 3.6, m: 'ashlar', G: `D.22:1.1${DARK} O.55:1.15 D.85:1${DARK}`, U: ['b2:1', '0', '0'], at: [[.25, .7]], t: 's', f: WHITE, y: [[.02, .98, 1, 2, '#e6e6e1', .6]], p: [.5, GRAN, 'ashlar'] }],
    // End of the passage: glazed door under a French window
    [244.7, -150.5, 0, '#a8977a', { g: 3.3, m: 'ashlar', G: 'd.912:1.05#2c2723', U: ['r1:1.05', 'w1:1', 'w1:1'], at: [[.912], [.912], [.912]], t: 's', f: WHITE }]],
  [SIDE]: [248.1, -154.1, 0, STONE, { g: 3.2, m: 'ashlar', G: 'D.14:.95#3b322b D.5:1#2a2724 D.82:1#2a2724', U: ['w3:.9', 'w3:.9'], t: 's', f: '#5a3a2c' }],
  [WHITEHOUSE]: [
    [234.9, -162.5, 0, WHITE, { g: 3.3, G: `D.3:1.05${DARK} W.68:1.05`, U: ['r3:1', '0'], t: 's', f: WHITE, y: [[.02, .98, 1, 1, '#e6e6e1', .6]], p: [.7, GRAN, 'ashlar'] }],
    [230.7, -159.8, 0, WHITE, { g: 3.3, G: 'D.78:1.05#4a3a2c', U: ['w2:1.05', 'w2:1.05'], at: [[.3, .78], [.3, .78]], t: 's', f: DARK, p: [.7, GRAN, 'ashlar'], a: [stone(.19, .41, 2.6, 4.3), stone(0, .05, 0, 10)] }]],
  [STONEHOUSE]: [
    [236.9, -167.9, 0, STONE, { g: 3.7, m: 'ashlar', G: `B.14:.8${DARK} W.42:.8${RED} B.64:.8${DARK} D.88:1.25${RED}`, U: ['w4:.9', 'w4:.9'], at: [[.14, .4, .64, .88], [.14, .4, .64, .88]], t: 's', f: RED }],
    [231.8, -174.5, 0, STONE, { g: 3.7, m: 'ashlar', G: `B.2:.8${RED} B.55:.8${RED} B.85:.8${RED}`, U: ['w3:.9', 'w3:.9'], t: 's', f: RED }]],
  [BALCONY]: [
    [247.6, -167.6, 0, WHITE, { g: 3.7, gm: 'plaster', gc: WHITE, G: 'd.48:1.05#3a2c24 B.9:1', U: ['l3:1.1', 'r2:1.1', 'w2:1.05'], at: [[.2, .48, .76], [.28, .7], [.28, .7]], t: 's', f: '#dcdad2', p: [.35, '#857a68', 'rubble'], a: [stone(0, .085, 0, 15), stone(.83, 1, 0, 1.3), stone(.965, 1, 1.3, 3.7), stone(.9, 1, 3.7, 15), stone(.34, .41, 1, 1.35), stone(.55, .62, 1, 1.35)] }],
    [252.4, -171.1, 0, WHITE, { g: 3.7, gm: 'plaster', gc: WHITE, G: 'D.14:.9#2f4a40 B.52:1 B.84:1', U: ['l3:1', 'w3:1', 'w3:1'], at: [[.14, .52, .84], [.14, .52, .84], [.14, .52, .84]], t: 's', f: '#4a554e', p: [.8, GRAN, 'ashlar'], a: [stone(0, .06, 0, 15), stone(.22, .28, 0, 15)] }]]
};
export const planSanMiguelEsquina = W => planTerrace(W, T);
export function sanMiguelEsquina(B, K, W, c) {
  K.c = c; terrace(B, K, W, c, T);
  const at = (id, i) => { const b = W.buildings.find(b => b.id === id); if (!b) return null; const [p, q] = rowsOf(b, T)[i].e, y = Math.min(W.ground(...p), W.ground(...q)); return Frame.wall(B, ...p, ...q, y); };
  // Long stone balcony on six curved brackets, each cut back in steps towards the wall
  { const f = at(BALCONY, 0); if (f) { const L = f.length, d = Math.abs(W.ground(252, -166.8) - W.ground(243.3, -167.4)), v = 3.7 + d + .05, a = .1, b = L * .95;
    f.box('trim', a, v - .2, 0, b, v, .9, c, ''); f.box('trim', a + .05, v - .28, 0, b - .05, v - .2, .8, c, ''); railing(f, a + .05, b - .05, v, .05, .84, 1, IRON);
    for (let i = 0; i < 6; i++) { const m = a + .35 + (b - a - .7) * i / 5; for (let j = 0; j < 9; j++) { const s = j / 9, out = .74 * (1 - Math.sin(s * Math.PI / 2)) + .1; f.box('trim', m - .16, v - .28 - .095 * (j + 1), 0, m + .16, v - .28 - .095 * j, out, c, ''); } } } }
  { const f = at(STONEHOUSE, 0); if (f) { const u = f.length * .88, p = f.p(u, 0, .5), y = W.ground(p[0], p[2]) - f.o[1]; for (const [w, h] of [[.65, .16], [.34, .32]]) f.box('trim', u - .95, y - .3, 0, u + .95, y + h, w, c, ''); } }
  // Blue flower boxes on the white wall facing the apse of San Miguel, vents in the cream wall, plant and menu board of the café
  { const f = at(WHITEHOUSE, 1); if (f) { const u = .8, P = f.p(u, 0, .5), y = W.ground(P[0], P[2]) - f.o[1]; f.box('paint', u - .04, y + 1, 0, u + .04, y + 2.1, .05, lin('#cfd1d0'), ''); for (const v of [1.05, 1.6]) { f.box('paint', u - .35, y + v, .04, u + .35, y + v + .2, .26, lin('#1f4f96'), 'd'); for (let i = 0; i < 9; i++) K.ball(f, u - .3 + i * .075, y + v + .25 + (i % 3) * .05, .15 + (i % 2) * .06, .07, 5, 1, lin(i % 4 ? '#47702f' : v > 1.5 ? '#eceae4' : '#d8b02c')); } } }
  { const f = at(SHUTTERS, 2); if (f) { const L = f.length; for (const u of [.15, .66]) { const P = f.p(u * L, 0, .5), y = W.ground(P[0], P[2]) - f.o[1]; for (let i = 0; i < 5; i++) f.box('iron', u * L - .25, y + .3 + i * .07, .02, u * L + .25, y + .34 + i * .07, .05, IRON, ''); } f.box('metal', .06, -.3, .02, .18, 7.2, .14, lin('#3a3d40'), ''); } }
}
