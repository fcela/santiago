// Courtyard of the cathedral cloister (1521 to 1590) and the cloister's wall on Rúa de Fonseca. From photographs: five arches on each side between
// buttresses with leafy pinnacles, a pierced parapet, a vaulted walk behind the arches and a stone basin on a paved court. The mapped
// outline gives the bays and the surface survey gives the level of the court, 6.9 m above Praza do Obradoiro.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { CORNICE, scale } from './baroque.js';
import { random, sash, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, DARK = [.03, .035, .04, .9], GREEN = lin('#24463f'), both = [-1, 1];
const YARD = [[49.09, 37.98], [79.82, 34.51], [83.62, 65.33], [52.68, 68.93]], MID = [66.3, 51.7], RISE = 6.9, DEEP = 5.6, THICK = .85, SPRING = 4.7, CROWN = 8.3, TOP = 9.1;
const SOUTH = [[42.08, 83.09], [91.83, 77.47]];
// Edges of the mapped outlines that this file replaces, or that would cross the vaulted walk.
const EDGES = [[[49.09, 38], [53.46, 75.77]], [[40.61, 70.34], [90.28, 64.55]], [[84.26, 72.19], [80.65, 40.42]], [[80.51, 40.44], [79.82, 34.51]], [[79.82, 34.51], [40.55, 38.94]], [[88.95, 39.45], [80.51, 40.44]], [[80.65, 40.42], [93.51, 38.97]], [[32.09, 39.91], [49.09, 38]], SOUTH];
const near = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < .3;
export const replaced = (a, b) => EDGES.some(([p, q]) => (near(a, p) && near(b, q)) || (near(a, q) && near(b, p)));
const OUT = YARD.map((c, i) => { const o = [...c]; for (const q of [YARD[(i + 1) % 4], YARD[(i + 3) % 4]]) { const l = Math.hypot(c[0] - q[0], c[1] - q[1]); o[0] += (c[0] - q[0]) / l * DEEP; o[1] += (c[1] - q[1]) / l * DEEP; } return o; });
const inside = (r, x, z) => { let k = false; for (let i = 0, j = 3; i < 4; j = i++) if ((r[i][1] > z) !== (r[j][1] > z) && x < (r[j][0] - r[i][0]) * (z - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) k = !k; return k; };
// Makes the court and its walk a floor to stand on
export function planCourt(W, y0) {
  W.trees = W.trees.filter(t => !(Math.hypot(t[0] - 76, t[1] - 62) < 2 || Math.hypot(t[0] - 94, t[1] - 62) < 2)); // parapet and tower in the height survey, not trees
  for (let x = 42; x < 92; x += .2) for (let z = 28; z < 76; z += .2) if (inside(OUT, x, z)) { const c = W.cell(x, z); if (c >= 0) W.solid[c] = 0; }
  YARD.forEach((P, i) => { const Q = YARD[(i + 1) % 4]; for (let k = 0; k < 50; k++) { const t = k / 50; if (t < .43 || t > .57) W.disc(P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t, .5); } });
  W.disc(65.5, 45.6, 1.7); W.floors.push((x, z) => x < 42 || x > 92 || z < 28 || z > 76 ? null : inside(OUT, x, z) ? y0 + RISE : null);
}
const sheet = (B, m, P, uv, c, up) => { const [a, b, d] = P, e = b.map((v, i) => v - a[i]), g = d.map((v, i) => v - a[i]); if ((e[2] * g[0] - e[0] * g[2]) * up < 0) { P = [...P].reverse(); uv = [...uv].reverse(); } B.poly(m, P, uv, c); };
const curve = a => Math.sqrt(Math.max(0, 1 - a * a)), vault = (a, b) => SPRING + (CROWN - SPRING) * Math.max(curve(a), curve(b));
// One bay of ribbed vault over the rectangle u0..u1, w0..w1
function bay(B, K, f, u0, u1, w0, w1, c) {
  const n = K.fine ? 10 : 4, at = (a, b, d = 0) => [u0 + (u1 - u0) * (a + 1) / 2, vault(a, b) - d, w0 + (w1 - w0) * (b + 1) / 2], q = i => -Math.cos(Math.PI * i / n);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const P = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(([k, l]) => at(q(k), q(l))); sheet(B, 'ashlar', P.map(p => f.p(...p)), P.map(p => [p[0], p[2]]), c, -1); }
  if (!K.fine) return; const rib = (g, r, m = 8) => { for (let i = 0; i < m; i++) K.rod(f, at(...g(i / m), .05), at(...g((i + 1) / m), .05), r, 'trim', 5); };
  for (const s of both) { rib(t => [s * (1 - t), 1 - t], .1); rib(t => [s * (1 - t), t - 1], .1); rib(t => [s * (1 - .45 * t), 1 - t], .07); rib(t => [s * (1 - .45 * t), t - 1], .07); rib(t => [s * (1 - t), 1 - .45 * t], .07); rib(t => [s * (1 - t), .45 * t - 1], .07); rib(t => [s * t, 0], .07, 6); rib(t => [0, s * t], .07, 6); }
  for (const [a, b, r] of [[0, 0, .3], [.55, 0, .2], [-.55, 0, .2], [0, .55, .2], [0, -.55, .2]]) K.ball(f, ...at(a, b, .08), r, 8, .6);
}
// Buttress on the court: plain foot, panelled stage with leaf work, and a pinnacle above the parapet
function buttress(K, f, u) {
  const c = K.c, box = (w, v0, v1, d, m = 'trim') => f.box(m, u - w, v0, -.1, u + w, v1, d, c, ''); box(.55, 0, .45, .85); box(.47, .45, 3.5, .75, 'ashlar'); box(.55, 3.5, 3.68, .85); box(.4, 3.68, 5.1, .62); box(.47, 5.1, 5.25, .7); box(.33, 5.25, 7.4, .5); box(.42, 7.4, 7.6, .62); box(.3, 7.6, TOP, .45); box(.45, TOP - .3, TOP + .12, .8);
  for (const s of both) { f.box('trim', u + s * .3 - .07, 3.7, .6, u + s * .3 + .07, 5.1, .72, c, ''); K.pinnacle(f, u + s * .36, 5.25, .5, 1.7, .12); }
  K.pinnacle(f, u, 5.25, .6, 2.6, .17); if (K.fine) for (let i = 0; i < 5; i++) for (const s of both) K.ball(f, u + s * (.4 - i * .03), 6 + i * .42, .5, .13, 5); box(.27, TOP + .1, TOP + 1.5, .4); box(.34, TOP + 1.5, TOP + 1.62, .47); f.lathe('carved', [[.27, 0], [.24, .3], [.12, 1.05], [.07, 1.45], [.16, 1.55], [.05, 1.75], [0, 1.85]], u, TOP + 1.6, .15, 6, c);
  if (K.fine) for (const [v, r] of [[.25, .3], [.7, .23], [1.15, .17]]) for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2; K.ball(f, u + Math.cos(a) * r, TOP + 1.6 + v, .15 + Math.sin(a) * r, .09, 5); }
}
// Pierced parapet: interlaced curves between two rails, with a leaf on each crossing
function parapet(K, f, L) {
  const c = K.c, v = TOP + .12; f.box('trim', 0, v, -.2, L, v + .14, .06, c, ''); const s = .72, n = Math.round(L / s), d = L / n; if (!K.fine) { f.box('trim', 0, v + .45, -.12, L, v + .6, 0, c, ''); f.box('trim', 0, v + .95, -.12, L, v + 1.08, 0, c, ''); }
  for (let i = 0; i < n; i++) { const u = d * i, P = (a, b) => [u + a * d, v + b, -.07]; if (!K.fine) { f.box('trim', u, v + .1, -.12, u + .16, v + 1.1, 0, c, ''); continue; } for (const Q of [[[0, .14], [.3, .4], [.3, .62], [0, .88]], [[1, .14], [.7, .4], [.7, .62], [1, .88]], [[.3, .5], [.7, .5]], [[0, .88], [.5, 1.02], [1, .88]]]) for (let k = 1; k < Q.length; k++) K.rod(f, P(...Q[k - 1]), P(...Q[k]), .07, 'trim', 5); K.ball(f, u, v + 1.06, -.07, .13, 5, 1.3); K.ball(f, u + d / 2, v + 1.12, -.07, .08, 5); }
}
export function court(B, K, W, y0) {
  const c = K.c, y = y0 + RISE, shade = c.map((x, i) => i < 3 ? x * .8 : x), flat = (R, v, up) => sheet(B, 'slabs', R.map(p => [p[0], y + v, p[1]]), R.map(p => [p[0] * .9 + p[1] * .45, p[1] * .9 - p[0] * .45]), c, up); flat(OUT, 0, 1);
  YARD.forEach((P, i) => {
    let f = Frame.wall(B, ...P, ...YARD[(i + 1) % 4], y); if (f.n[0] * (MID[0] - P[0]) + f.n[2] * (MID[1] - P[1]) < 0) f = Frame.wall(B, ...YARD[(i + 1) % 4], ...P, y);
    const L = f.length, s = L / 5, w = 4.2, holes = Array.from({ length: 5 }, (_, j) => ({ u: s * (j + .5) - w / 2, v: j === 2 ? 0 : 1, w, h: j === 2 ? 7.4 : 6.4, arch: w / 2 }));
    wall(f, 'ashlar', 0, L, 0, TOP, holes, c, { depth: THICK }); const back = Frame.wall(B, ...[f.p(L, 0, -THICK), f.p(0, 0, -THICK)].flatMap(p => [p[0], p[2]]), y); wall(back, 'ashlar', 0, L, 0, CROWN, holes, shade, { depth: .01 });
    for (const h of holes) { const m = h.u + w / 2, V = 5.3; for (const [r, d, q] of [[2.2, .03, .1], [2.42, .02, .07]]) for (let k = 0; k < 16; k++) { const p = a => [m - Math.cos(Math.PI * a / 16) * r, V + Math.sin(Math.PI * a / 16) * r, d]; K.rod(f, p(k), p(k + 1), q, 'trim', 5); } for (const e of both) { const x = m + e * 2.2; f.lathe('trim', [[.2, 0], [.2, .4], [.11, .5], [.1, V - 1.25], [.17, V - 1.1], [.17, V - 1]], x, 1, .02, 8, c); f.box('trim', x - .22, 0, 0, x + .22, 1, .2, c); } if (h.v) f.box('trim', h.u - .1, .88, -THICK - .1, h.u + w + .1, 1.02, .14, c, ''); }
    for (let j = 1; j < 5; j++) buttress(K, f, s * j); f.mould('trim', scale(CORNICE, .75), 0, L, TOP - .5, c, false); parapet(K, f, L);
    { const g = f.turn(-Math.PI / 4); buttress(K, g, 0); }
    sheet(B, 'slabs', [[-DEEP, 0], [L, 0], [L, -DEEP], [-DEEP, -DEEP]].map(([u, w]) => f.p(u, TOP - .4, w)), [[0, 0], [L, 0], [L, 5], [0, 5]], c, 1);
    // Vaulted walk, its back wall with a carved band, and the corner bay
    const g = f.shift(0, 0, -DEEP); g.rect('ashlar', -DEEP, 0, L + DEEP, CROWN, 0, shade); g.box('trim', -DEEP, 3.75, 0, L + DEEP, 3.85, .1, c); g.box('carved', -DEEP, 3.85, 0, L + DEEP, 4.4, .06, c); g.mould('trim', scale(CORNICE, .4), -DEEP, L + DEEP, 4.4, c, false); g.box('trim', 0, 0, 0, L, .45, .5, c);
    for (let j = 0; j < 5; j++) { bay(B, K, f, s * j, s * (j + 1), -DEEP, -THICK, shade); K.relief(g, s * (j + .5) - .55, 5.2, s * (j + .5) + .55, 6.8, .05, 40 + i * 5 + j); } bay(B, K, f, -DEEP, 0, -DEEP, 0, shade);
    for (let j = 0; j <= 5; j++) for (const [q, o] of [[g, .02], [f, -THICK]]) q.lathe('trim', [[.12, 0], [.3, .35], [.36, .5], [.3, .6]], s * j, SPRING - .55, o, 8, c);
  });
  // Stone basin with a fluted bowl on a square step
  const o = Frame.wall(B, ...YARD[0], ...YARD[1], y).shift(15.5, 0, 0), n = o.n[0] * (MID[0] - 64) + o.n[2] * (MID[1] - 36) > 0 ? 9 : -9, b = o.shift(0, 0, n); b.box('trim', -1.9, 0, -1.9, 1.9, .16, 1.9, c, ''); b.lathe('trim', [[.75, .16], [.7, .3], [.55, .45], [.6, .55], [1.05, .72], [1.35, 1], [1.4, 1.2], [1.46, 1.22], [1.46, 1.36], [1.28, 1.36], [1.2, 1.1], [.6, .85], [0, .8]], 0, 0, 0, K.fine ? 36 : 14, c); if (K.fine) for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2, p = (r, v) => [Math.cos(a) * r, v, Math.sin(a) * r], P = [[.62, .56], [1.05, .73], [1.33, 1], [1.4, 1.2]]; for (let k = 1; k < 4; k++) K.rod(b, p(...P[k - 1]), p(...P[k]), .07, 'trim', 5); }
  south(B, K, W, y0);
  { const f = Frame.wall(B, 88.95, 39.48, 93.51, 38.97, y0); f.rect('ashlar', 0, -2, f.length, 16, 0, c); }
}
// Wall on Rúa de Fonseca: cellar openings, two rows of framed windows with a heavy string course between them, and an attic row under the eaves
function south(B, K, W, y0) {
  const c = K.c, R = random(355), f = Frame.wall(B, ...SOUTH[0], ...SOUTH[1], y0), L = f.length, a = 6.2, wing = W.cathedral.find(q => q.id === 793961355), T = wing.h - wing.rh, X = [3, 7, 10.8, 17.6, 21.4, 25.2, 29.2, 33.2, 37.2, 41].map(e => L - e), hole = (v, w, h) => X.map(u => ({ u: u - w / 2, v, w, h }));
  const low = X.slice(0, 7).map(u => ({ u: u - .65, v: 1.95, w: 1.3, h: 1.15 })), one = hole(4.05, 1.15, 1.75), two = hole(8.5, 1.15, 1.95), top = hole(13.35, .95, 1.15); wall(f, 'ashlar', a, L, -2, 7, [...low, ...one], c, { depth: .4 }); wall(f, 'ashlar', a, L, 7, T, [...two, ...top], c, { depth: .4 });
  for (const h of low) f.rect('glass', h.u, h.v, h.u + h.w, h.v + h.h, -.38, DARK); for (const h of [...one, ...two, ...top]) sash(f, h, GREEN, R, { rows: h.h > 1.5 ? 3 : 2 });
  for (const h of one) { surround(f, h, c, .3, .05); f.box('trim', h.u - .42, h.v + h.h - .1, 0, h.u - .3, h.v + h.h + .42, .08, c); f.box('trim', h.u + h.w + .3, h.v + h.h - .1, 0, h.u + h.w + .42, h.v + h.h + .42, .08, c); f.box('trim', h.u - .42, h.v + h.h + .3, 0, h.u + h.w + .42, h.v + h.h + .45, .12, c); f.box('trim', h.u - .42, h.v - .5, 0, h.u + h.w + .42, h.v - .3, .14, c); }
  for (const h of two) { surround(f, h, c, .2, .06); f.box('trim', h.u - .3, h.v - .22, 0, h.u + h.w + .3, h.v - .02, .2, c); f.box('trim', h.u - .28, h.v + h.h + .2, 0, h.u + h.w + .28, h.v + h.h + .32, .12, c); } for (const h of top) surround(f, h, c, .16, .05);
  f.mould('trim', scale(CORNICE, .8), a, L, 6.75, c, true); f.mould('trim', scale(CORNICE, .7), a, L, 12.1, c, true); f.mould('trim', scale(CORNICE, .7), a, L, T - .5, c, true); f.box('trim', a, -2, 0, L, 1.35, .22, c); f.mould('trim', [[.22, 0], [.3, .05], [.3, .16], [.16, .3], [.06, .4], [0, .42]], a, L, 1.35, c, true);
  K.relief(f, L - 14.8, 4.6, L - 13.6, 6.5, .06, 21); for (let u = a + 5; u < L; u += 7.6) { K.rod(f, [u, 12.55, .1], [u, 12.75, 1.15], .14, 'trim', 6); K.ball(f, u, 12.8, 1.15, .18, 6); }
}
