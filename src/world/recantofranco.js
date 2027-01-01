// Small square where Rúa da Raíña meets Rúa do Franco: the white house of the restaurant Sexto II with its green foot, the white house with a narrow opening between its windows, the stone house with a
// large shop window and the gabled house of a souvenir shop, with two parasols in front. From panoramas of October 2026 and street pictures of September 2015 (Mapillary).
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { front, planFronts, row } from './alleruulloa.js';
import { text } from './lettering.js';
import { lineRoof } from './valdedeusroof.js';
const lin = (h, a = .2) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const WHITE = '#e8e7e2', DARK = '#23282a', GREEN = '#1b4634', LIME = lin('#dfdeda', .5), GRAN = lin('#9c8d76', .6), OLD = lin('#85807a', .9), FOOT = lin('#234436', .3), SLATE = lin('#33443f', .3), GABLE = 543787926, EAVE = 6.7;
const F = {
  sexto: { id: 193321788, y: 251.2, e: [[51.1, 219.2], [47.2, 228.8]], top: 13.1, v: [[-3, 13.1, 'plaster', LIME]], h: [[.2, 0, 1.25, 2.4, 'D', GREEN], [.55, 1.05, 1.6, 1.55, 'S', GREEN], [.82, 0, 1.05, 2.35, 'D', GREEN], ...row([.2, .52, .83], 3.9, 1, 2.1, 'f', WHITE), ...row([.2, .52, .83], 7.2, 1, 2.1, 'f', WHITE), ...row([.2, .52, .83], 10.5, 1, 1.5, 'w', WHITE)], b: [], pipe: .02 },
  slit: { id: 193321801, y: 251.45, e: [[47.2, 228.8], [45, 235]], top: 12.2, v: [[-3, 12.2, 'plaster', LIME]], h: [[.44, 0, 1.25, 2.65, 'D', DARK], ...row([.2, .72], 3.75, .95, 1.5, 'w', WHITE), ...row([.2, .72], 5.75, .95, 2.7, 'f', WHITE), ...row([.2, .72], 9.9, .95, 1.5, 'w', WHITE), [.46, 6.9, .45, 1.1, 'O', DARK]], b: [], pipe: .97 },
  shop: { id: 1234133323, y: 251.55, e: [[45, 235], [40.8, 233.9]], top: 13.7, v: [[-3, 13.7, 'ashlar', OLD]], h: [[.56, .12, 2.3, 2.75, 'S', DARK], [.42, 3.9, 1.05, 1.85, 'w', WHITE], [.42, 6.3, 1.05, 2.6, 'f', WHITE], [.42, 10.5, .95, 1.5, 'w', WHITE]], b: [] },
  // Nearly blind side of the house of the café Stella: granite at the street corner, few windows further in
  blind: { id: 193319740, y: 251.1, e: [[35, 222.4], [47.4, 223]], top: 11.4, v: [[-3, 11.4, 'plaster', LIME]], h: [[.62, 3.5, .9, 1.35, 'w', WHITE], [.6, 6.9, .95, 2, 'f', WHITE], [.84, 0, 1, 2.3, 'D', GREEN], [.84, 3.5, .8, 1.3, 'w', WHITE]], b: [] },
  // The side of the stone house above the gabled one
  over: { id: 1234133323, y: 251.55, e: [[40.8, 233.9], [38.1, 241.1]], top: 13.7, v: [[-3, 13.7, 'ashlar', OLD]], h: [[.5, 7.6, 1, 2.1, 'f', WHITE], ...row([.35, .72], 10.5, .9, 1.5, 'w', WHITE)], b: [] },
  gable: { id: GABLE, y: 251.3, e: [[40.8, 233.9], [34.5, 232.4]], top: EAVE, v: [[-3, EAVE, 'plaster', LIME]], h: [[.47, 0, 1.3, 2.65, 'S', DARK], [.13, 2.75, .6, .55, 'B', DARK], [.78, 2.75, .62, .6, 'B', DARK], [.45, 4.55, .72, 1.15, 'w', WHITE]], b: [] }
};
const SHADES = [[39.3, 226.9], [39, 230.4]], TABLES = [[40.6, 224.8], [42.5, 226], [37.9, 228.5], [41.2, 228.8], [43, 229.6], [37.2, 231.1]], CREAM = lin('#dcd5c6', 0), IRON = lin('#232629', 0), TOP = lin('#d9d9d4', 0);
export function planRecantoFranco(W) {
  planFronts(W, F); const g = W.buildings.find(b => b.id === GABLE); if (g) lineRoof(g, [[31.6, 243.7], [34.5, 232.4], [40.8, 233.9], [40.6, 246.5]], 2.1, 0);
}
export function recantoFranco(B, K, W, c) {
  K.c = c; const g = {}; Object.entries(F).forEach(([n, k], i) => { g[n] = front(B, K, W, GRAN, k, 4400 + i); });
  // Painted foot of a wall, left out at the openings [centre, width]
  const foot = (f, top, gaps, col) => { const L = f.length; let p = 0; for (const [u, w] of [...gaps, [1, 0]]) { const a = u * L - w / 2; if (a > p) f.box('plaster', p, -2.5, 0, a, top, .025, col, ''); p = u * L + w / 2; } };
  // Granite panels under a row of windows, as wide as their frames
  const panels = (f, us, w, list) => { for (const u of us) for (const [a, e] of list) f.box('ashlar', u * f.length - w / 2, a, 0, u * f.length + w / 2, e, .03, GRAN, ''); };
  { const f = g.sexto, L = f.length; foot(f, 1.05, [[.2, 1.55], [.82, 1.35]], FOOT); f.box('paint', .55 * L - .95, .98, 0, .55 * L + .95, 1.04, .32, lin(GREEN, 0), ''); // shelf under the window
    f.box('paint', .37 * L - .38, 1.25, 0, .37 * L + .38, 2.35, .03, lin('#16191a', 0), ''); text(K, f, 'RESTAURANTE', .37 * L - .33, 2.1, .075, { w: .035, r: .006, c: lin('#8fbf4a', 0) }); text(K, f, 'SEXTO II', .37 * L - .33, 1.5, .11, { w: .035, r: .01, c: lin('#8fbf4a', 0) });
    f.box('iron', 0, 3.2, 0, L, 3.23, .05, IRON, ''); panels(f, [.2, .52, .83], 1.3, [[3.25, 3.7], [6.4, 7], [9.7, 10.3]]); }
  { const f = g.slit, L = f.length; foot(f, 1.1, [[.44, 1.55]], FOOT); panels(f, [.2, .72], 1.25, [[3.15, 3.6], [5.4, 5.6], [8.95, 9.75]]); f.box('iron', 0, 3.05, 0, L, 3.08, .05, IRON, ''); f.box('paint', .44 * L - .6, 2.3, -.1, .44 * L + .6, 2.63, -.04, lin('#5a2a28', 0), ''); f.box('iron', .7 * L, 2.75, 0, .7 * L + .18, 3, .22, IRON, ''); }
  { const f = g.shop, L = f.length; for (const v of [3.2, 9.5]) f.box('trim', 0, v, 0, L, v + .2, .1, GRAN, ''); f.box('paint', .56 * L - 1.1, 2.45, -.1, .56 * L + 1.1, 2.85, -.06, lin('#2b3134', 0), ''); }
  { const f = g.blind; f.box('ashlar', 0, -2, 0, .85, 11.3, .03, GRAN, ''); panels(f, [.6], 1.25, [[6.05, 6.75]]); foot(f, 1.05, [[.84, 1.3]], FOOT); f.box('paint', f.length * .7 - .3, 1.3, 0, f.length * .7 + .3, 2.1, .08, IRON, ''); f.box('paint', f.length * .7 - .25, 1.35, .08, f.length * .7 + .25, 2.05, .085, lin('#e6e2d6', 0), ''); }
  g.over.box('trim', 0, 9.5, 0, g.over.length, 9.7, .1, GRAN, '');
  { // Gable: a mossy cornice at the height of the eaves and a white triangle under the slopes of the roof
    const f = g.gable, L = f.length, P = [[-.05, EAVE + .12], [L + .05, EAVE + .12], [L / 2, EAVE + 2.12]]; foot(f, 1.15, [[.47, 1.6]], SLATE); B.poly('plaster', P.map(p => f.p(...p, .08)), P, LIME, f.n); f.box('trim', -.1, EAVE - .12, 0, L + .1, EAVE + .1, .28, lin('#6f6c5c', .95), '');
    f.box('trim', L - .42, -2, 0, L, EAVE - .12, .035, GRAN, ''); panels(f, [.45], 1, [[3.55, 4.4]]); f.box('paint', .78 * L - .45, 1.35, 0, .78 * L + .45, 2, .02, lin('#eceae4', 0), ''); }
  const at = (x, z) => new Frame(B, [x, W.ground(x, z), z], [-.25, 0, .968], [-.968, 0, -.25]);
  for (const [x, z] of SHADES) { const f = at(x, z), R = 1.65, E = 2.4, T = 3.2, V = .24, P = [[-R, R], [R, R], [R, -R], [-R, -R]]; f.lathe('paint', [[.3, 0], [.3, .1], [.03, .12], [.028, T], [0, T + .06]], 0, 0, 0, 10, IRON);
    P.forEach((p, i) => { const q = P[(i + 1) % 4], a = f.p(p[0], E, p[1]), b = f.p(q[0], E, q[1]), t = f.p(0, T, 0), a1 = f.p(p[0], E - V, p[1]), b1 = f.p(q[0], E - V, q[1]); for (const l of [[a, b, t], [b, a, t]]) B.poly('paint', l, [[0, 0], [1, 0], [.5, 1]], CREAM); B.quad('paint', a1, b1, b, a, 0, 0, 1, 1, CREAM); B.quad('paint', b1, a1, a, b, 0, 0, 1, 1, CREAM); K.rod(f, [0, T - .04, 0], [p[0] * .98, E - .03, p[1] * .98], .012, 'metal', 4, IRON); }); W.disc(x, z, .3); }
  // White table tops on four black legs, and black chairs with a slatted back
  TABLES.forEach(([x, z], i) => { const f = at(x, z); f.box('paint', -.55, .71, -.35, .55, .74, .35, TOP, ''); for (const u of [-.5, .5]) for (const w of [-.3, .3]) f.box('paint', u - .018, 0, w - .018, u + .018, .71, w + .018, IRON, ''); W.disc(x, z, .5);
    for (const [u, s] of i % 2 ? [[-.25, 1], [.25, -1]] : [[0, 1], [.1, -1]]) { const w = s * .68; f.box('paint', u - .21, .43, w - .2, u + .21, .46, w + .2, IRON, ''); for (const a of [-.19, .19]) { K.rod(f, [u + a, 0, w - .18 * s], [u + a, .44, w - .18 * s], .012, 'paint', 4, IRON); K.rod(f, [u + a, 0, w + .2 * s], [u + a, .84, w + .24 * s], .012, 'paint', 4, IRON); } for (let v = .56; v < .85; v += .08) f.box('paint', u - .2, v, w + .21 * s - .01, u + .2, v + .045, w + .21 * s + .01, IRON, ''); const p = f.p(u, 0, w); W.disc(p[0], p[2], .22); } });
}
