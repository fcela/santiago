// Colexio de San Xerome, on the south side of Praza do Obradoiro. Its front was measured on a frontal photograph against the
// mapped length: seven bays either side of the portal's axis, two iron balconies, and the portal of about 1490 brought here from
// the old hospital, with ten saints around the arch, the Virgin between two saints under it, and three figures on each side.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { CORNICE, scale } from './baroque.js';
import { evergreen } from './dressing.js';
import { door, railing, random, sash, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, WHITE = lin('#4a5a5c'), GREEN = lin('#1f4a40'), IRON = lin('#26221f');
export const XEROME = 2716461; const FRONT = [[21.17, 57.28], [-8.68, 64.23]], EAVE = 8.7, near = (x, z, p) => Math.hypot(x - p[0], z - p[1]) < .6;
const level = W => W.ground(6, 58.5);
export function planColleges(W) { for (const b of W.buildings) if (b.id === XEROME) { b.h = level(W) + EAVE - b.y; b.k = 'old'; const inner = b.r[0]; b.r[0] = inner.filter((_, i) => { const k = i - i % 2, x = inner[k], z = inner[k + 1]; return !(near(x, z, [30.5, 87]) || near(x, z, [30.8, 88.7])); }); b.sides = null; for (const x of [28.6, 29.8]) W.disc(x, 88, .9);
  b.skip = s => ([s.ax, s.bx].every(x => x > -9 && x < 21.6) && [s.az, s.bz].every(z => z < 65)) || ([s.ax, s.bx].every(x => x > 20.9 && x < 28.6) && [s.az, s.bz].every(z => z > 57 && z < 89.6)); b.look = { m: 's', up: 'w', f: 'w', plain: 1 }; b.fit = 1; b.done = 1; } }
export function xerome(B, K, W, c) {
  const f = Frame.wall(B, ...FRONT[0], ...FRONT[1], level(W)).shift(0, 0, .17), L = Math.hypot(FRONT[1][0] - FRONT[0][0], FRONT[1][1] - FRONT[0][1]), m = L / 2, R = random(XEROME), at = [4.5, 8.3, 11.95], both = [-1, 1], FL = 4.85;
  const low = both.flatMap(s => at.map(d => ({ u: m + s * d - .72, v: 1.7, w: 1.44, h: 1.8 }))), up = both.flatMap(s => at.map((d, i) => i === 1 ? { u: m + s * d - .5, v: FL + .02, w: 1, h: 2.35 } : { u: m + s * d - .5, v: 5.85, w: 1, h: 1.4 })), small = both.map(s => ({ u: m + s * 1.65 - .45, v: 7.1, w: .9, h: .65 })), gate = { u: m - 1.2, v: 0, w: 2.4, h: 3.75 };
  wall(f, 'ashlar', 0, L, -2, 4.4, [...low, gate], c, { depth: .55 }); wall(f, 'ashlar', 0, L, 4.4, EAVE, [...up, ...small], c, { depth: .4 }); for (const h of [...low, ...up, ...small]) { sash(f, h, WHITE, R, { rows: h === small[0] || h === small[1] ? 2 : 3 }); surround(f, h, c, .14, .03, h.h < 2); }
  f.box('trim', 0, -2, 0, m - 2.4, .35, .1, c); f.box('trim', m + 2.4, -2, 0, L, .35, .1, c); f.mould('trim', scale(CORNICE, .75, .7), 0, L, EAVE - .55, c, true);
  for (const s of both) { const a = m + Math.min(s * 3.7, s * 14.9), b = a + 11.2; f.mould('trim', [[.72, -.18], [.9, -.08], [.9, 0], [0, 0]], a, b, FL, c, true); B.quad('trim', f.p(a, FL - .18, 0), f.p(b, FL - .18, 0), f.p(b, FL - .18, .72), f.p(a, FL - .18, .72), 0, 0, 11.2, .7, c); railing(f, a + .03, b - .03, FL, 0, .84, 1, IRON, .13); for (let i = 0; i < 6; i++) { const u = a + .5 + i * 2.04; for (const [v0, v1, w] of [[4.42, 4.67, .74], [4.15, 4.42, .54], [3.85, 4.15, .3]]) f.box('trim', u - .14, v0, -.02, u + .14, v1, w, c, ''); } }
  // Pinnacles over the portal, and the shield of the crown
  for (const d of [-3, 0, 3]) { f.box('trim', m + d - .3, EAVE - .6, 0, m + d + .3, EAVE, .7, c, ''); K.pinnacle(f, m + d, EAVE + .02, .35, 1.7, .22); }
  f.box('trim', m - .62, 7, 0, m + .62, 8.15, .06, c); K.relief(f, m - .52, 7.05, m + .52, 7.95, .08, 90); f.lathe('carved', [[.28, 0], [.34, .08], [.26, .16], [.36, .34], [.1, .44], [0, .5]], m, 7.98, .12, 10, c);
  portal(f.shift(m, 0, 0), K, gate); street(B, K, W, c);
}
function portal(f, K, gate) {
  const c = K.c, B = f.B, S = 4.35, ring = (r0, r1, w, back = -.1, mat = 'trim') => { const n = 28; for (let i = 0; i < n; i++) { const p = (k, r, q) => f.p(-Math.cos(Math.PI * k / n) * r, S + Math.sin(Math.PI * k / n) * r, q); B.quad(mat, p(i, r0, w), p(i + 1, r0, w), p(i + 1, r1, w), p(i, r1, w), i * .2, 0, i * .2 + .2, r1 - r0, c, f.n); B.quad(mat, p(i, r1, back), p(i, r1, w), p(i + 1, r1, w), p(i + 1, r1, back), 0, 0, .3, .2, c); B.quad(mat, p(i, r0, w), p(i, r0, back), p(i + 1, r0, back), p(i + 1, r0, w), 0, 0, .3, .2, c); } }, bead = (r, w, k) => { for (let i = 0; i < 28; i++) { const p = j => [-Math.cos(Math.PI * j / 28) * r, S + Math.sin(Math.PI * j / 28) * r, w]; K.rod(f, p(i), p(i + 1), k, 'trim', 6); } };
  // Arch: a leafy outer edge, then ten saints standing around it, each under a small canopy
  ring(2.1, 2.32, .34); bead(2.2, .36, .1); for (let i = 0; i <= 40; i++) { const a = Math.PI * i / 40; K.ball(f, -Math.cos(a) * 2.3, S + Math.sin(a) * 2.3, .3, .07, 5); } ring(1.32, 2.12, .1); bead(1.36, .16, .08); bead(2.05, .2, .06);
  for (let i = 0; i < 10; i++) { const a = Math.PI * (i + .5) / 10, x = -Math.cos(a), y = Math.sin(a), g = new Frame(B, f.p(x * 1.42, S + y * 1.42, .16), f.t, f.n); saint(g, K, x, y, .56, i); }
  // Tympanum: the Virgin between two saints, over a hanging double-curved edge
  f.B.poly('fine', [f.p(0, S - .25, -.12), ...Array.from({ length: 19 }, (_, i) => f.p(Math.cos(Math.PI * i / 18) * 1.32, S - .25 + Math.sin(Math.PI * i / 18) * 1.55, -.12))], [[0, 0], ...Array.from({ length: 19 }, (_, i) => [Math.cos(Math.PI * i / 18) * 1.3, Math.sin(Math.PI * i / 18) * 1.3])], c, f.n); f.box('fine', -1.32, S - .62, -.5, 1.32, S - .2, -.1, c, ''); for (const s of [-1, 1]) { K.rod(f, [s * .1, S - .72, -.08], [s * .65, S - .56, -.08], .07, 'trim', 6); K.rod(f, [s * .65, S - .56, -.08], [s * 1.2, S - .68, -.08], .07, 'trim', 6); } K.statue(f, 0, S - .55, .02, 1.45); K.ball(f, 0, S - .62, .02, .17, 8, .8); for (const s of [-1, 1]) K.statue(f, s * .6, S - .2, -.02, .85); for (let i = 0; i < 9; i++) { const a = Math.PI * (i + .5) / 9; K.ball(f, -Math.cos(a) * 1.12, S - .1 + Math.sin(a) * 1.22, -.06, .1, 6); }
  // Jambs: moulded base, bundles of carved shafts, three standing figures, and a shelf under the arch
  for (const s of [-1, 1]) { const b = (u0, v0, w0, u1, v1, w1) => f.box('trim', Math.min(s * u0, s * u1), v0, w0, Math.max(s * u0, s * u1), v1, w1, c, ''); b(1.2, -2, -.3, 2.4, .3, .22); b(1.2, .3, -.3, 2.36, 2.25, 0); b(1.2, 2.2, -.3, 2.42, 2.34, .2); b(1.2, 3.8, -.3, 2.42, 3.96, .22); b(1.3, 3.96, -.3, 2.36, 4.22, .06); b(1.2, 4.22, -.3, 2.44, 4.36, .24); b(1.22, 2.34, -.3, 2.36, 3.8, -.02); for (const [u, w] of [[1.32, -.04], [1.55, .02], [1.78, .05], [2, .07], [2.24, .07]]) { f.lathe('trim', [[.11, .3], [.12, .42], [.07, .5], [.07, 2.05], [.11, 2.2]], s * u, 0, w, 8, c); for (let v = .7; v < 2; v += .26) K.ball(f, s * u, v, w + .05, .05, 5); } for (const [u, w] of [[1.32, 0], [1.66, .06], [2.02, .1]]) K.statue(f, s * u, 2.34, w, 1.38); K.rod(f, [s * 2.3, 2.34, .1], [s * 2.3, 3.8, .1], .06, 'trim', 7); }
  // Door of two leaves with square panels
  // The doors stand open: a dark vestibule, with one leaf folded back against each jamb
  const dark = lin('#0d0f0f'); f.rect('paint', -1.2, 0, 1.2, gate.h, -.95, dark); for (const s of [-1, 1]) { f.box('paint', s > 0 ? 1.1 : -1.2, 0, -.95, s > 0 ? 1.2 : -1.1, gate.h, -.3, GREEN, ''); for (let i = 0; i < 9; i++) f.box('paint', s > 0 ? 1.08 : -1.12, .15 + i * .4, -.88, s > 0 ? 1.12 : -1.08, .42 + i * .4, -.4, GREEN, ''); } f.box('paint', -1.2, gate.h - .03, -.95, 1.2, gate.h, -.3, dark, '');
}
// A small standing figure whose head points outwards along (x, y), with a rounded canopy above it.
function saint(g, K, x, y, h, i) { const at = (k, d = 0, w = 0) => [x * k - y * d, y * k + x * d, w]; K.rod(g, at(0), at(h * .3), .11, 'carved', 8); K.rod(g, at(h * .28), at(h * .74), .095, 'carved', 8); K.ball(g, ...at(h * .88), .075, 7); for (const s of [-1, 1]) K.rod(g, at(h * .66, s * .09), at(h * (.45 + (i % 3) * .05), s * .04, .1), .035, 'carved', 5); K.ball(g, ...at(h * 1.1, 0, -.02), .12, 7, .7); }

// Side on the street that leads to Rúa do Franco, measured on panoramas of October 2026: eleven metres of plain wall, then a green door between deep-set windows with wide
// granite frames, small windows under the eave, a worn carved shield, and in the corner a low porch with a rounded edge and plants on its roof.
const SASH = lin('#3c5a47'), DOOR = lin('#2f6a41'), BLACK = lin('#1b1c1c'), PLATE = lin('#d6d2c8'), LEAVES = lin('#4d6b2e');
function street(B, K, W, c) {
  const y = level(W), f = Frame.wall(B, 27.9, 87.5, 21.17, 57.28, y).shift(0, 0, .04), L = f.length + .18, R = random(77), A = -1.76, H = (u, v, w, h) => ({ u: u - w / 2, v, w, h });
  const low = [H(.25, 1.15, .95, 2.1), H(5.65, 1.05, 1.15, 2.25), H(10.1, 1.1, 1.15, 2.2), H(19.95, 1.3, 1.2, 2.05)], gate = H(14.8, 0, 1.45, 2.85), up = [H(-1.15, 6.1, .5, 1.05), H(0, 6, .85, 1.4), H(5.4, 6, .9, 1.4), H(10.3, 6, .9, 1.4), H(15, 6, .9, 1.45), H(19.85, 5.65, 1.25, 1.8)];
  wall(f, 'ashlar', A, L, -2, 4.6, [...low, gate], c, { depth: .5 }); wall(f, 'ashlar', A, L, 4.6, EAVE, up, c, { depth: .35 }); f.mould('trim', scale(CORNICE, .75, .7), A, L, EAVE - .55, c, true);
  f.box('ashlar', L - .02, -2, -.3, L + .005, EAVE - .1, .04, c);
  for (const h of low) { sash(f, h, SASH, R, { back: .42, rows: 4 }); surround(f, h, c, .3, .05); }
  up.forEach((h, i) => { sash(f, h, i ? SASH : BLACK, R, { back: .28, rows: 3, leaves: i ? 2 : 1 }); surround(f, h, c, .13, .04); if (i === 1 || i === 2) for (const s of [0, 1]) { const u = h.u + s * h.w, e = u + (s ? .18 : -.18), P = (v, t) => [u + (e - u) * t, v, .03 + .4 * t]; for (const t of [0, .5, 1]) K.rod(f, P(h.v, t), P(h.v + h.h, t), .022, 'paint', 4, SASH); for (let k = 0; k < 4; k++) K.rod(f, P(h.v + h.h * k / 3, 0), P(h.v + h.h * k / 3, 1), .02, 'paint', 4, SASH); } });
  // Door of two leaves with raised panels, and the white plate over it
  f.rect('paint', gate.u, 0, gate.u + gate.w, gate.h, -.4, DOOR); for (let i = 0; i < 9; i++) for (const s of [0, 1]) { const u = gate.u + .09 + s * .7, v = .12 + i * .3; f.box('paint', u, v, -.4, u + .17, v + .2, -.365, DOOR); f.box('paint', u + .25, v, -.4, u + .57, v + .2, -.365, DOOR); } f.box('paint', gate.u + gate.w / 2 - .035, 0, -.4, gate.u + gate.w / 2 + .035, gate.h, -.34, DOOR); surround(f, gate, c, .3, .05, false);
  f.box('paint', 14.55, 3.5, 0, 15.02, 3.95, .03, PLATE); if (K.fine) K.relief(f, 12.35, 6.1, 12.85, 7.3, .05, 23);
  // Pipes with their boxes, and the glass panel on two posts
  for (const [u, v] of [[1.95, 8], [1.15, 4.4], [-1.62, 8]]) K.rod(f, [u, -.6, .1], [u, v, .1], .045, 'iron', 6, BLACK); f.box('paint', 1, 3.5, 0, 1.3, 3.85, .16, PLATE); f.box('paint', 1.03, 2.95, 0, 1.25, 3.15, .12, PLATE);
  f.box('paint', 2.3, -.35, .75, 3.5, 1.3, .78, lin('#8fb0a4'), ''); for (const u of [2.27, 3.5]) f.box('metal', u, -.9, .73, u + .05, 1.35, .8, c, '');
  // Wall of the next wing above the porch
  const g = Frame.wall(B, 30.8, 88.7, 28.1, 89.2, y).shift(0, 0, .3), w = { u: .5, v: 4.75, w: 1.1, h: 2 }; wall(g, 'ashlar', 0, g.length, -1.5, 8.1, [w], c, { depth: .25 }); sash(g, w, SASH, R, { back: .2, rows: 4 }); g.box('paint', w.u, w.v + 1.4, -.2, w.u + w.w, w.v + 1.5, -.1, SASH); surround(g, w, c, .12, .04);
  const P = [[30.8, 88.7], [30.6, 87.55], [30.46, 87.28], [30.22, 87.1], [29.94, 87.08], [27.9, 87.5]], T = 3.75;
  for (let i = 0; i < 5; i++) { const q = Frame.wall(B, ...P[i], ...P[i + 1], y), l = q.length, d = i ? null : { u: .1, v: -.45, w: .9, h: 2.55 }; wall(q, 'fine', 0, l, -1.5, T - .3, d ? [d] : [], c, { depth: .12 }); if (d) door(q, d, GREEN, R); q.mould('trim', scale(CORNICE, .45, .4), 0, l, T - .35, c, i === 0 || i === 4); if (i === 4) { q.box('trim', .6, 1, 0, 1.75, 2.9, .03, c); q.box('paint', .85, 2.2, .03, 1.45, 2.55, .06, PLATE); } }
  const roof = [...P, [28.1, 89.2]].reverse(); B.poly('fine', roof.map(p => [p[0], y + T - .03, p[1]]), roof.map(p => [p[0] - 27, p[1] - 86]), lin('#6f7a58', .3), [0, 1, 0]);
  for (let i = 0; i < 9; i++) evergreen(B, 28.4 + i * .24, y + T - .05, 88 + R() * .5, .16 + R() * .12, .3 + R() * .35, LEAVES);
  // Round blue sign, straight on and to the left, on a pole before the porch
  const n = Frame.wall(B, 31.75, 86.75, 30.75, 86.85, W.ground(31.25, 86.8)), WHITE2 = lin('#eef0ee'), disc = (r, w, c) => { for (let k = 0; k < 20; k++) { const a = Math.PI * k / 10, b = Math.PI * (k + 1) / 10; B.poly('paint', [n.p(.5, 2.95, w), n.p(.5 + Math.cos(a) * r, 2.95 + Math.sin(a) * r, w), n.p(.5 + Math.cos(b) * r, 2.95 + Math.sin(b) * r, w)], [[0, 0], [1, 0], [1, 1]], c, n.n); } };
  K.rod(n, [.5, 0, 0], [.5, 3.25, 0], .035, 'paint', 7, PLATE); disc(.33, .05, WHITE2); disc(.305, .055, lin('#1f6fb8')); n.rect('paint', .38, 2.91, .72, 2.99, .06, WHITE2); B.poly('paint', [n.p(.25, 2.95, .06), n.p(.42, 2.82, .06), n.p(.42, 3.08, .06)], [[0, 0], [1, 0], [1, 1]], WHITE2, n.n); W.disc(31.25, 86.8, .2);
}
