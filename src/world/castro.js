// Foot of Rúa do Castro by the University, from street pictures of 30 March 2026 on Mapillary: the monument to King Alfonso II in its triangular garden with camellias, the wall of irregular
// stones that holds the garden, the pavement above the steps, and the granite house beside the white corner house.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { random } from './houses.js';
import { centred } from './lettering.js';
import { roundTree } from './prazafonseca.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, clamp = v => Math.max(0, Math.min(1, v)), ease = t => t * t * (3 - 2 * t);
// Garden: west tip, north tip, and the two ends of its edge along the steps
const W0 = [271.9, 162.75], N0 = [279.3, 151.6], E1 = [280, 159.3], E0 = [280.05, 162.3], KING = [277.7, 159.9], STEEL = lin('#8f9395'), BRONZE = lin('#2c3032');
const TREES = [[273.9, 161, 1.3], [276.1, 157.9, 1.1], [278.5, 153.9, 1], [279.3, 156.9, 1.25], [279, 161.1, 1.25]], LEAVES = ['#23351c', '#2d4224', '#1b2b16', '#38502c', '#1a2614'];
const T = { 539830001: [282.5, 152.2, 0, '#85765a', { m: 'ashlar', g: 3.1, G: 'B.13:.9#2a3a3c D.37:1.05#27423f B.62:.9#2a3a3c B.87:.95#6f8796', U: ['w4:.95', 'd4:1'], at: [[.13, .38, .62, .87], [.13, .38, .62, .87]], f: '#dfe2e2', t: 's', p: [.9, '#8d877b', 'plaster'] }] };
const disc = (B, f, u, v, w, r, c) => B.poly('paint', Array.from({ length: 28 }, (_, i) => f.p(u + Math.cos(i * Math.PI / 14) * r, v + Math.sin(i * Math.PI / 14) * r, w)), Array.from({ length: 28 }, (_, i) => [i, 0]), c, f.n), along = (x, z) => { const a = W0, b = N0, l = Math.hypot(b[0] - a[0], b[1] - a[1]); return -((x - a[0]) * (b[1] - a[1]) - (z - a[1]) * (b[0] - a[0])) / l; }, wallTop = x => .32 + .72 * clamp((x - W0[0]) / (E0[0] - W0[0]));
export const castroSurface = (line, fill) => { line([276.6, 140.5, 273.4, 148.6, 268.6, 158, 266.6, 162.6], 5.2, 'sett'); fill([[...W0, ...N0, 279.9, 156, ...E1, ...E0]], 'grass'); };
export function planCastro(W) {
  planTerrace(W, T); const street = W.ground(281, 162), high = street + 1.27, low = W.ground(281, 150.4);
  const pave = z => high + (low - high) * clamp((159.3 - z) / 8.9);
  // The ground rises from the cobbles to the garden and to the pavement above the steps
  W.cuts.push({ fine: 16, b: [271.5, 150.4, 282.9, 162.4], f(x, z, h) { const d = along(x, z); if (d <= 0 || z < 150.4) return h; if (z > 159.3) { if (x > 279.95 || z > 162.35 + (W0[1] - 162.4) * clamp((280 - x) / 8)) return h; } const back = h + (pave(Math.min(z, 159.3)) - h), front = h + wallTop(x) - .1, t = x > 280 ? 1 : ease(clamp((162.3 - z) / 3.2)); return h + Math.max(0, front + (back - front) * t - h) * ease(clamp(d / 1.7)); } });
  W.trees = W.trees.filter(([x, z]) => !(x > 271 && x < 281 && z > 151 && z < 163.5)); for (const [x, z] of TREES) W.disc(x, z, .35); W.disc(...KING, 1.3);
  const n = 20; for (let i = 0; i <= n; i++) W.disc(W0[0] + (E0[0] - W0[0]) * i / n, W0[1] + (E0[1] - W0[1]) * i / n, .3);
}
// King Alfonso II: bare legs under a short tunic with a scalloped belt, right hand at the chest, long cloak to the ground and a shield at the left side
function king(B, K, f, c) {
  const fine = K.fine !== false, S = K.c; K.c = c; const rod = (p, q, r, n = 9) => K.rod(f, p, q, r, 'carved', n), ball = (...a) => K.ball(f, ...a);
  for (const s of [-1, 1]) { const k = s * .13, d = s > 0 ? .08 : 0; rod([k * 1.05, .1, d], [k, .5, d + .02], .075); ball(k, .52, d + .03, .08, 8, 1.1); rod([k, .52, d + .02], [k * .95, .95, .02], .098); rod([k * 1.05, .02, d], [k * 1.05, .3, d], .085); f.box('carved', k * 1.05 - .075, 0, d - .09, k * 1.05 + .075, .1, d + .2, c, ''); }
  const P = [], U = [], n = fine ? 28 : 10; for (const [v, a, b, w] of [[.76, .27, .2, 1], [.95, .235, .175, .6], [1.1, .2, .15, 0], [1.16, .215, .16, 0], [1.35, .25, .175, 0], [1.48, .25, .16, 0], [1.57, .16, .12, 0], [1.63, .075, .075, 0], [1.72, .07, .07, 0]]) { P.push(Array.from({ length: n + 1 }, (_, i) => { const t = -i / n * 6.2832, q = 1 + w * .05 * Math.sin(t * 9); return f.p(Math.cos(t) * a * q, v, Math.sin(t) * b * q); })); U.push(Array.from({ length: n + 1 }, (_, i) => [i / n * 1.5, v])); } B.grid('carved', P, U, c, true);
  for (let i = 0; i < 9; i++) { const t = Math.PI * (i + .5) / 9; ball(-Math.cos(t) * .225, 1.06, Math.sin(t) * .175, .045, 6, 1.3); }
  ball(0, 1.83, .02, .112, 14, 1.25); ball(0, 1.74, .07, .07, 8, 1.1); rod([0, 1.83, .12], [0, 1.795, .15], .016, 5); f.lathe('carved', [[.118, 0], [.128, .05], [.13, .09], [.09, .1], [0, .1]], 0, 1.9, .01, 14, c); for (let i = 0; i < 8; i++) ball(Math.cos(i * .785) * .122, 2.01, .01 + Math.sin(i * .785) * .122, .022, 5); for (const s of [-1, 1]) rod([s * .1, 1.88, -.01], [s * .11, 1.66, -.02], .045, 6);
  rod([-.23, 1.5, 0], [-.33, 1.22, .08], .08); rod([-.33, 1.22, .08], [-.04, 1.44, .22], .062); ball(-.02, 1.45, .22, .055, 7); rod([.23, 1.5, 0], [.34, 1.2, .03], .08); rod([.34, 1.2, .03], [.3, .96, .16], .062); ball(.3, .94, .17, .055, 7);
  f.shift(.4, 0, .02).turn(.9).box('carved', -.22, .02, -.03, .22, .95, .05, c, '');
  const q = fine ? 34 : 12, rows = [[0, .37, .3, .95], [.4, .35, .28, .95], [.9, .345, .26, 1], [1.25, .34, .23, 1.05], [1.48, .3, .2, 1.2], [1.6, .15, .13, 1.5]].map(([v, a, b, open]) => Array.from({ length: q + 1 }, (_, i) => { const t = Math.PI * (-.5) + (i / q - .5) * (6.2832 - open * 2.2), g = 1 + .07 * Math.sin(i * 1.55) * (1.5 - v * .7); return f.p(-Math.cos(t) * a * g, v, Math.sin(t) * b * g + .02); }));
  B.grid('carved', rows, rows.map((r, j) => r.map((_, i) => [i * .07, j * .32])), c); B.grid('carved', rows.map(r => r.slice().reverse()), rows.map((r, j) => r.map((_, i) => [i * .07, j * .32])), c); K.c = S;
}
export function castro(B, K, W, c) {
  terrace(B, K, W, c, T); K.c = c; const R = random(842), fine = K.fine !== false, g = (x, z) => W.ground(x, z);
  // Retaining wall: large irregular stones, its top rising towards the steps
  { const f = Frame.wall(B, ...W0, ...E0, 0), L = f.length, n = 16, top = u => { const p = f.p(u, 0, .7); return g(p[0], p[2]) + wallTop(p[0]); }, col = lin('#7b7464'); for (let i = 0; i < n; i++) { const a = L * i / n, b = L * (i + 1) / n, ya = top(a), yb = top(b); B.quad('rubble', f.p(a, ya - 2, 0), f.p(b, yb - 2, 0), f.p(b, yb, 0), f.p(a, ya, 0), a, -2, b, 0, col, f.n); B.quad('trim', f.p(a, ya, .03), f.p(b, yb, .03), f.p(b, yb, -.4), f.p(a, ya, -.4), a, 0, b, .43, c, [0, 1, 0]); B.quad('trim', f.p(a, ya - .12, .03), f.p(b, yb - .12, .03), f.p(b, yb, .03), f.p(a, ya, .03), a, 0, b, .12, c, f.n); }
    f.box('ashlar', L - .5, top(L) - 2, -.45, L + .12, top(L) + .1, .06, c, ''); const e = Frame.wall(B, ...E0, ...E1, 0); for (let i = 0; i < 6; i++) { const a = e.length * i / 6, b = e.length * (i + 1) / 6, y = top(L) + (i + 1) * .07; e.box('rubble', a, y - 2, -.3, b, y, .02, col, ''); } }
  // Pedestal: a broad block with a sloping top, a step, and the shaft with its sunken inscription
  const y = g(...KING), f = new Frame(B, [KING[0], y, KING[1]], [.531, 0, .847], [-.847, 0, .531]), b = lin('#77705f', .9); f.box('ashlar', -.98, -.6, -.9, .98, .92, .9, b, ''); { const o = [[-1.02, .9], [1.02, .9], [1.02, -.9], [-1.02, -.9]].map(([u, w]) => [u, w * 1.04]), q = [[-.7, .64], [.7, .64], [.7, -.64], [-.7, -.64]]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; B.poly('trim', [f.p(o[i][0], .92, o[i][1]), f.p(o[j][0], .92, o[j][1]), f.p(q[j][0], 1.16, q[j][1]), f.p(q[i][0], 1.16, q[i][1])], [[0, 0], [2, 0], [1.7, .4], [.3, .4]], b); } }
  f.box('trim', -.62, 1.1, -.58, .62, 1.42, .58, b, ''); f.box('ashlar', -.54, 1.42, -.5, .54, 2.62, .44, b, ''); for (const [u0, v0, u1, v1] of [[-.54, 1.42, -.36, 2.62], [.36, 1.42, .54, 2.62], [-.36, 1.42, .36, 1.66], [-.36, 2.48, .36, 2.62]]) f.box('trim', u0, v0, .4, u1, v1, .5, b, ''); f.box('trim', -.46, 2.62, -.44, .46, 2.8, .44, b, '');
  ['ALFONSO II EL CASTO', 'PRIMER REY PEREGRINO', 'LA CIUDAD DE OVIEDO'].forEach((s, i) => centred(K, f, s, 0, 2.3 - i * .15, .052, { w: .445, r: .004, c: lin('#3d382e') }));
  f.box('iron', -.18, .2, .9, .42, .68, .93, BRONZE, ''); for (const [u, v] of [[-.15, .23], [.39, .23], [-.15, .65], [.39, .65]]) K.ball(f, u, v, .93, .014, 6, 1, STEEL); for (let i = 0; i < 4; i++) f.box('paint', -.1 + (i % 2) * .03, .6 - i * .035, .93, .34 - (i % 2) * .03, .612 - i * .035, .933, lin('#6a7072')); K.ball(f, -.02, .36, .93, .05, 8, 1.2, lin('#4a5053')); K.ball(f, .26, .36, .93, .045, 8, 1.3, lin('#4a5053'));
  king(B, K, f.shift(0, 2.8, 0), lin('#8b8478', .8));
  // Camellias in flower: dark glossy crowns on short trunks, red blossoms, white ones on the tree beside the king
  TREES.forEach(([x, z, r], n) => { const h = g(x, z), C = (n === 4 ? ['#e8e4dc', '#d9d2c6', '#8f222c'] : ['#7d1822', '#8f222c', '#6b141c']).map(q => lin(q)); [[.86, 0, .95], [.6, .5, .95 + r * .35], [.55, .55, .95 + r * .7], [.5, .2, .95 + r]].forEach(([q, l, clear], k) => { const a = R() * 6.283, X = x + Math.cos(a) * r * l, Z = z + Math.sin(a) * r * l, s = r * q; roundTree(B, K, R, X, h, Z, s, clear, LEAVES, !k); const t = new Frame(B, [X, h + clear + s * .72, Z], [1, 0, 0], [0, 0, 1]); for (let i = fine ? 34 : 7; i--;) { const a = R() * 6.283, e = Math.acos(1.7 * R() - .7); K.ball(t, Math.sin(e) * Math.cos(a) * s, Math.cos(e) * s * .76, Math.sin(e) * Math.sin(a) * s, .018 + R() * .024, 6, .75, C[R() * 3 | 0]); } }); });
  // No-entry sign at the tip of the garden, with a round sign behind it
  { const q = new Frame(B, [271.5, g(271.5, 163.5), 163.5], [.5, 0, .866], [-.866, 0, .5]); K.rod(q, [0, 0, 0], [0, 2.75, 0], .03, 'paint', 8, STEEL); disc(B, q, 0, 2.45, .05, .3, lin('#b3141c')); disc(B, q.turn(Math.PI), 0, 2.45, -.045, .3, STEEL); q.box('paint', -.21, 2.405, .05, .21, 2.495, .056, lin('#e9ebec'), ''); K.rod(q, [.16, 0, -.12], [.16, 2.4, -.12], .028, 'paint', 8, STEEL); disc(B, q, .16, 2.1, -.17, .24, lin('#5d6264')); disc(B, q.turn(Math.PI), -.16, 2.1, .175, .24, lin('#5d6264')); W.disc(271.5, 163.5, .3); }
}
