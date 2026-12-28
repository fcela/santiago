// Post office on Rúa do Franco (1930), from photographs on Wikimedia Commons: the granite tower on the corner with Travesa de Fonseca,
// the arcade and white wing beside it, and the front on Rúa do Franco with the portal kept from a house of the late fifteenth century.
// Heights of the tower and the wings are from the survey. The windows of the wing on Rúa do Franco repeat those of the other wing, and the
// portal's place along that front is an estimate.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { CORNICE, scale } from './baroque.js';
import { H, arc, level, on, plane } from './chapels.js';
import { random, sash, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, ID = 146070649, WHITE = lin('#e6e4dd'), BLUE = lin('#2c4860'), GREEN = lin('#1d3f38'), BACK = lin('#8d877b'), DARK = [.12, .15, .17, .7], SHADE = [.16, .15, .135, .9], YELLOW = lin('#c79a2c'), both = [-1, 1];
const N0 = [27.5, 180.17], N1 = [33.5, 181], E0 = [36, 184.3], E1 = [35.25, 189.4], IN = [26.2, 188.1], WEST = [18.3, 178.9], SOUTH = [32.9, 205.6], EAVE = 13.9, TOP = 19;
export function planCorreos(W) {
  const b = W.buildings.find(q => q.id === ID); if (!b) return; const y = level(W, [N1, E0]), skip = [[N1, WEST], [E0, N1], [SOUTH, E0]].map(on);
  b.h = y + EAVE - b.y; b.fit = 1; b.look = { m: 'p#e6e4dd', up: 'www', f: 'b', plain: 1 }; b.skip = s => skip.some(q => q(s)); b.flush = i => i > 1 && i < 5;
}
// Three lights under one stone frame
function triple(f, u, v, c, R, h = 1.75) { const hs = lights(u, v, h); f.box('trim', u - 1.55, v - .24, 0, u + 1.55, v, .16, c); f.box('trim', u - 1.5, v + h, 0, u + 1.5, v + h + .24, .09, c); for (const s of [-1.42, -.475, .475, 1.42]) f.box('trim', u + s - .115, v, 0, u + s + .115, v + h, .06, c); for (const x of hs) sash(f, x, BLUE, R, { rows: 3 }); return hs; }
const lights = (u, v, h = 1.75) => [-1, 0, 1].map(i => H(u + i * .95, v, .72, h));
const corbels = (f, L, v, c) => { f.box('trim', 0, v + .25, 0, L, v + .5, .42, c, ''); for (let u = .25; u < L; u += .55) f.box('trim', u - .09, v, 0, u + .09, v + .25, .32, c); };
export function wings(B, K, W, c) {
  const y = level(W, [N1, E0]), R = random(ID); {
    const f = Frame.wall(B, ...N0, ...WEST, y), L = f.length, n = 3, s = L / n, V = 2.55, r = (s - .62) / 2, X = Array.from({ length: n }, (_, i) => s * (i + .5)), arches = X.map(u => ({ ...H(u, 0, r * 2, V + r), arch: r })), G = [L * .27, L * .75];
    wall(f, 'plaster', 0, L, 4.9, EAVE, G.flatMap(u => [...lights(u, 6), ...lights(u, 10.1)]), WHITE, { depth: .28 }); wall(f, 'plaster', 0, L, -1.5, 4.9, arches, WHITE, { depth: .7 }); for (const u of G) for (const v of [6, 10.1]) triple(f, u, v, c, R);
    for (let i = 0; i < n; i++) { const u = X[i]; arc(K, f, u, V, r + .16, .05, .17, 18); for (const e of both) f.box('ashlar', e < 0 ? u - r - .31 : u + r, -1.5, -.7, e < 0 ? u - r : u + r + .31, V - .22, .06, c); for (const e of both) f.box('trim', e < 0 ? u - r - .31 : u + r - .06, V - .22, -.72, e < 0 ? u - r + .06 : u + r + .31, V, .12, c); if (i) { const m = s * i, P = [[m - .3, 4.6], [m + .3, 4.6], [m + .3, 4.1], [m, 3.86], [m - .3, 4.1]]; f.B.poly('trim', P.map(p => f.p(...p, .08)).reverse(), P.slice().reverse(), c, f.n); K.ball(f, m, 4.28, .06, .15, 9); } }
    // Back wall of the arcade, with a round-headed window or door in each bay
    const g = f.shift(0, 0, -3.2); g.rect('ashlar', 0, -.4, L, 4.6, 0, BACK); f.B.quad('ashlar', f.p(0, .02, -3.2), f.p(L, .02, -3.2), f.p(L, .02, 0), f.p(0, .02, 0), 0, 0, L, 3.2, BACK); f.B.quad('plaster', f.p(0, 4.5, 0), f.p(L, 4.5, 0), f.p(L, 4.5, -3.2), f.p(0, 4.5, -3.2), 0, 0, L, 3.2, WHITE);
    for (const u of [0, L]) plane(B, 'ashlar', [f.p(u, -.4, 0), f.p(u, 4.6, 0), f.p(u, 4.6, -3.2), f.p(u, -.4, -3.2)], f.t.map(x => u ? -x : x), BACK);
    X.forEach((u, i) => { const v = i === 1 ? .1 : 1.1; g.rect('glass', u - .6, v, u + .6, 2.8, .03, DARK); const P = Array.from({ length: 9 }, (_, k) => [u + Math.cos(Math.PI * k / 8) * .6, 2.8 + Math.sin(Math.PI * k / 8) * .6]); g.B.poly('glass', P.map(p => g.p(...p, .03)), P, DARK, g.n); arc(K, g, u, 2.8, .68, .03, .09, 12); if (i === 1) for (const e of both) g.box('paint', e < 0 ? u - .58 : u + .02, .1, .03, e < 0 ? u - .02 : u + .58, 2.75, .07, GREEN); });
    f.box('ashlar', 0, -1.5, -.72, L, .04, .05, c); corbels(f, L, EAVE - .5, c);
  }
  const f = Frame.wall(B, ...SOUTH, ...E1, y), L = f.length, G = [L * .18, L * .5, L * .82], m = L * .5, low = [L * .12, L * .27, L * .73, L * .88].map(u => H(u, 1.35, 1.2, 1.7)), gate = { ...H(m, .1, 2.3, 3.55), arch: 1.15 };
  wall(f, 'ashlar', 0, L, -1.8, 4.9, [gate, ...low], c, { depth: .45 }); wall(f, 'plaster', 0, L, 4.9, EAVE, G.flatMap(u => [...lights(u, 6), ...lights(u, 10.1)]), WHITE, { depth: .28 }); for (const u of G) for (const v of [6, 10.1]) triple(f, u, v, c, R); for (const h of low) sash(f, h, BLUE, R, { rows: 3 }); f.box('trim', 0, 4.8, 0, L, 5.05, .14, c); corbels(f, L, EAVE - .5, c);
  // Portal: carved jambs and two small arches meeting in a hanging point, iron tracery over glass doors
  for (const e of both) { for (const [d, q, w] of [[.12, .09, .1], [.34, .12, .06], [.58, .09, .12]]) { K.rod(f, [m + e * (1.15 + d), 0, w], [m + e * (1.15 + d), 2.6, w], q, 'trim', 8); arc(K, f, m, 2.6, 1.15 + d, w, q, 20); } for (let k = 0; k < 9; k++) K.ball(f, m + e * 1.49, .4 + k * .27, .15, .07, 6); f.box('trim', e < 0 ? m - 1.85 : m + 1.15, 0, 0, e < 0 ? m - 1.15 : m + 1.85, .32, .25, c); }
  if (K.fine) for (let k = 1; k < 15; k++) { const a = Math.PI * k / 15; K.ball(f, m - Math.cos(a) * 1.49, 2.6 + Math.sin(a) * 1.49, .15, .08, 6); } for (const e of both) arc(K, f, m + e * .57, 2.62, .57, -.12, .045, 12, 'iron'); f.rect('glass', gate.u, .1, gate.u + 2.3, 3.7, -.4, DARK); f.box('paint', gate.u, 2.45, -.3, gate.u + 2.3, 2.66, -.12, GREEN, ''); for (const e of both) f.box('paint', e < 0 ? gate.u : gate.u + 2.12, .1, -.3, e < 0 ? gate.u + .18 : gate.u + 2.3, 2.45, -.1, GREEN, ''); f.box('paint', gate.u + 1.7, .15, -.39, gate.u + 2.1, 2.4, -.36, YELLOW, ''); f.box('metal', m - .02, .1, -.39, m + .02, 2.45, -.34, [.6, .62, .63, .3], '');
}
const pinnacle = (K, f, u, v, w, c) => { f.box('trim', u - .2, v, w - .2, u + .2, v + 1.7, w + .2, c, ''); f.lathe('trim', [[.3, 0], [.3, .12], [.2, .18], [.02, 1.5]], u, v + 1.7, w, 8, c); if (K.fine) for (let k = 0; k < 4; k++) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) K.ball(f, u + a * (.2 - k * .045), v + 2 + k * .3, w + b * (.2 - k * .045), .065, 5); K.ball(f, u, v + 3.25, w, .1, 6); };
export function tower(B, K, W, c) {
  const y = level(W, [N1, E0]), R = random(ID + 1), faces = [[E1, E0, 1], [E0, N1, 1], [N1, N0, 1], [N0, IN, 0], [IN, E1, 0]];
  for (const [a, b, street] of faces) {
    const f = Frame.wall(B, ...a, ...b, y).shift(0, 0, .12), L = f.length, m = L / 2, w = Math.min(.68, (L - 1.6) / 3.6), three = [-1, 0, 1].map(i => ({ ...H(m + i * (w + .42), 15.35, w, 2.15), arch: w * .45 }));
    if (street) {
      const r = Math.min(1.3, L / 2 - .7), low = { ...H(m, 0, r * 2, 3.7), arch: .55 }, one = H(m, 6, 1.15, 2.35), two = { ...H(m, 10.35, 1.15, 2.4), arch: .4 };
      wall(f, 'ashlar', 0, L, -1.8, 4.75, [low], c, { depth: .8 }); wall(f, 'ashlar', 0, L, 4.75, 14.4, [one, two], c, { depth: .35 }); f.rect('paint', low.u, -1.5, low.u + low.w, 3.75, -.78, SHADE); f.rect('glass', m - .55, 1.1, m + .55, 2.9, -.76, DARK); f.box('ashlar', 0, -1.8, 0, .55, 1, .1, c); f.box('ashlar', L - .55, -1.8, 0, L, 1, .1, c); f.mould('trim', scale(CORNICE, .6), 0, L, 4.55, c, true);
      for (const h of [one, two]) { sash(f, h, BLUE, R, { rows: 4 }); for (const s of both) f.box('trim', s < 0 ? h.u - .2 : h.u + h.w, h.v, 0, s < 0 ? h.u : h.u + h.w + .2, h.v + h.h, .07, c); f.box('trim', h.u - .32, h.v - .2, 0, h.u + h.w + .32, h.v, .16, c); }
      f.box('trim', one.u - .2, 8.35, 0, one.u + one.w + .2, 8.55, .08, c); f.box('trim', m - .5, 8.75, 0, m + .5, 10.05, .06, c); K.relief(f, m - .4, 8.85, m + .4, 9.95, .1, 7); arc(K, f, m, 12.35, .72, .08, .11, 12); for (const s of both) K.ball(f, m + s * .78, 12.4, .1, .13, 7); f.lathe('trim', [[.16, 0], [.1, .25], [0, .5]], m, 13.05, .1, 7, c);
    } else wall(f, 'ashlar', 0, L, EAVE - 1, 14.4, [], c);
    // Upper stage with three lights to a side, then the pierced parapet
    f.mould('trim', scale(CORNICE, .8), -.05, L + .05, 14.1, c, true); wall(f, 'ashlar', 0, L, 14.4, TOP - .4, three, c, { depth: .4 }); for (const h of three) sash(f, h, GREEN, R, { rows: 3 }); f.box('trim', three[0].u - .3, 15.1, 0, three[2].u + w + .3, 15.35, .18, c); for (let i = 0; i < 4; i++) { const u = m + (i - 1.5) * (w + .42); K.rod(f, [u, 15.35, .1], [u, 17.1, .1], .09, 'trim', 8); f.box('trim', u - .17, 17.1, 0, u + .17, 17.3, .22, c); }
    f.mould('trim', scale(CORNICE, .9), -.1, L + .1, TOP - .55, c, true); f.box('trim', 0, TOP, -.1, L, TOP + .16, .28, c, ''); f.box('trim', 0, TOP + 1.05, -.08, L, TOP + 1.22, .26, c, ''); const n = Math.max(3, Math.round(L / 1.05)), s = L / n;
    for (let i = 0; i < n; i++) { const u = s * i; f.box('trim', u - .07, TOP + .16, -.02, u + .07, TOP + 1.05, .2, c, ''); for (const [p, q] of [[.16, 1.05], [1.05, .16]]) K.rod(f, [u + .07, TOP + p, .09], [u + s - .07, TOP + q, .09], .06, 'trim', 5); K.ball(f, u + s / 2, TOP + .6, .09, .13, 7); }
    K.rod(f, [0, -1, -.04], [0, TOP, -.04], .17, 'trim', 8); pinnacle(K, f, 0, TOP, .05, c);
  }
  plane(B, 'ashlar', [E1, E0, N1, N0, IN].map(p => [p[0], y + TOP + .02, p[1]]), [0, 1, 0], c);
}
