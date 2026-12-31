// Praza de San Roque: the former hospital with its portal, the chapel with its double belfry, and the La Salle school.
// From photographs on Wikimedia Commons of 2009 to 2026 and street pictures of 2019 on Mapillary; heights scaled against the widths on the map.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { CORNICE, scale } from './baroque.js';
import { arc, coping, ends, flatter, H, level, on, oval, plane, under } from './chapels.js';
import { door, random, sash, surround, wall } from './houses.js';
import { bell } from './parishes.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, GREEN = lin('#2f5a30'), OLIVE = lin('#3f5230'), WHITE = lin('#dfddd6', .3), FRAME = lin('#5d5a48'), DARK = [.03, .035, .04, .9], BRASS = lin('#b79a4c'), both = [-1, 1];
const HOSPITAL = 2594125, CHAPEL = 158251912, PORTAL = [[292.53, -300.59], [291.27, -296.89]], GABLE = [[302.63, -323.33], [301.12, -311.7]];
const slabs = (G, U, o) => ({ g: 3.7, m: 'fine', G, U, t: '#a39d90', f: '#3f2e28', ...o });
const T = {
  [HOSPITAL]: [
    [295.1, -306.8, 0, '#dfddd6', { g: 4.9, G: 'B.32:.8#5d5a48 B.63:1.1#5d5a48', U: ['www:1.2'], at: [[.32, .63, .92]], t: 's', f: '#5d5a48' }],
    [289.2, -289.3, 0, '#dfddd6', { g: 4.9, G: 'B.13:.9#5d5a48 B.62:.8#5d5a48', U: ['www:1.2'], at: [[.08, .26, .6]], t: 's', f: '#5d5a48' }],
    [308.2, -309.4, 0, '#dfddd6', { g: 4.9, G: 'W.86:1#5d5a48', U: ['w1:1'], at: [[.86]], t: 's', f: '#5d5a48' }]],
  39246259: [
    [335.9, -360.7, 0, '#b9b5ab', slabs('R.42:1.4#cbbf9f R.72:1.4#cbbf9f', ['w3:1.3', 'w3:1.3'], { at: [[.13, .45, .77], [.13, .45, .77]] })],
    [335.8, -343.8, 0, '#b9b5ab', slabs('D.08:1.6#6a3f2a W.38:1.2#cbbf9f W.64:1.2#cbbf9f W.88:1.2#cbbf9f', ['w3:1.2', 'w3:1.2'], { at: [[.32, .62, .88], [.32, .62, .88]] })],
    [356.1, -329.9, 0, '#d5d3cc', slabs(Array.from({ length: 8 }, (_, i) => `G${((i + .5) / 8).toFixed(3).slice(1)}:4.6#4f6b45`).join(' '), ['w12:1.7', 'w12:1.7', 'w12:1.7'], { m: 'plaster', gc: '#a9a59b' })]],
};
export function planSanRoque(W) {
  planTerrace(W, T);
  for (const b of W.buildings) if (b.id === HOSPITAL || b.id === CHAPEL) { const e = b.id === CHAPEL ? GABLE : PORTAL, t = on(e), s = b.skip, r = b.r[0], n = r.length / 2; b.skip = (...a) => t(...a) || !!s?.(...a); b.fit = b.done = 1; if (b.id === CHAPEL) { b.h = level(W, GABLE) + 8.3 - b.y; b.flush = i => t({ ax: r[2 * i], az: r[2 * i + 1], bx: r[2 * ((i + 1) % n)], bz: r[2 * ((i + 1) % n) + 1] }); b.look = { m: 'p#dfddd6', up: '', f: 'k', plain: 1 }; flatter(b, 2.6); } }
}
const start = (B, W, e) => { const f = Frame.wall(B, ...e[0], ...e[1], level(W, e)); f.length = Math.hypot(e[1][0] - e[0][0], e[1][1] - e[0][1]); return f; };
export function sanRoque(B, K, W, c) {
  terrace(B, K, W, c, T); K.c = c; const b = W.buildings.find(b => b.id === HOSPITAL);
  { // Portal of the hospital: arms of the founder in the arch, a pair of pilasters on pedestals, and two saints in a small temple between urns
    const f = start(B, W, PORTAL), L = f.length, M = L / 2, R = random(HOSPITAL), E = b.y + b.h - f.p(0, 0, 0)[1], h = H(M, .45, 2.05, 2.95); wall(f, 'plaster', 0, L, -1, E, [h], WHITE, { depth: .5 }); ends(f, 'plaster', L, -1, E, .55, WHITE);
    door(f, h, GREEN, R); for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) K.ball(f, h.u + .2 + i * .33, .75 + j * .48, -.36, .035, 6, 1, BRASS);
    f.box('slabs', M - 1.75, -.6, 0, M + 1.75, .16, .95, c, ''); f.box('slabs', M - 1.5, -.6, 0, M + 1.5, .32, .6, c, ''); f.box('slabs', M - 1.1, -.6, -.4, M + 1.1, .45, .3, c, '');
    for (const s of both) { const u = M + s * 1.6; f.box('trim', M + s * 1.13 - .11, .45, 0, M + s * 1.13 + .11, 3.45, .14, c, ''); f.box('trim', u - .42, -.6, 0, u + .42, .55, .5, c, ''); f.box('trim', u - .33, .55, 0, u + .33, 1.65, .42, c, ''); f.box('trim', u - .4, 1.65, 0, u + .4, 1.85, .5, c, ''); f.box('trim', u - .27, 1.85, 0, u + .27, 4.55, .28, c, ''); f.box('trim', u - .34, 4.55, 0, u + .34, 4.75, .36, c, ''); for (const v of [2.3, 3.75]) K.ball(f, u, v, .27, .13, 9, 1.3); for (const v of [2.75, 3.3]) f.box('trim', u - .15, v - .2, .28, u + .15, v + .2, .33, c, ''); }
    f.box('fine', M - 1.35, 3.4, 0, M + 1.35, 4.75, .1, c, ''); arc(K, f, M, 3.45, 1.12, .14, .1); f.box('trim', M - 1.25, 3.38, 0, M + 1.25, 3.5, .16, c, ''); K.ball(f, M, 3.95, .02, .3, 12, 1.2); f.box('carved', M - .4, 4.32, .08, M + .4, 4.38, .2, c, ''); for (const s of both) for (let i = 0; i < 4; i++) for (let j = 0; j <= i; j++) K.ball(f, M + s * (.5 + j * .13), 4.2 - i * .16, .1, .05, 6);
    f.box('trim', M - 2, 4.75, 0, M + 2, 5.35, .32, c, ''); f.mould('trim', scale(CORNICE, .5), M - 2.05, M + 2.05, 5.3, c, true, .3); f.box('trim', M - 2.3, 5.7, 0, M + 2.3, 5.76, .5, c, '');
    const N = both.map(s => H(M + s * .56, 6, .72, 1.6, .36)); { const g = f.shift(0, 0, .3); wall(g, 'fine', M - 1.2, M + 1.2, 5.76, 7.95, N, c, { depth: .28 }); for (const s of both) plane(B, 'fine', [f.p(M + s * 1.2, 5.76, 0), f.p(M + s * 1.2, 7.95, 0), f.p(M + s * 1.2, 7.95, .3), f.p(M + s * 1.2, 5.76, .3)], f.t.map(x => x * s), c); for (const n of N) { g.rect('fine', n.u, n.v, n.u + n.w, n.v + n.h, -.27, K.dark); K.statue(g, n.u + n.w / 2, n.v, -.02, 1.35); arc(K, g, n.u + n.w / 2, n.v + n.h - .36, .42, .03, .045); } for (const s of [-1, 0, 1]) g.box('trim', M + s * 1.08 - .1, 5.76, 0, M + s * 1.08 + .1, 7.8, .07, c, ''); g.box('trim', M - 1.35, 7.8, -.3, M + 1.35, 8, .22, c, ''); plane(B, 'fine', [g.p(M - 1.3, 8, 0), g.p(M + 1.3, 8, 0), g.p(M, 8.62, 0)], f.n, c); coping(g, [[M - 1.5, 7.98], [M, 8.68]], -.3, .28, .14, c); coping(g, [[M, 8.68], [M + 1.5, 7.98]], -.3, .28, .14, c); K.cross(g, M, 8.1, .03, .32, c); }
    for (const s of both) f.lathe('carved', [[.16, 0], [.18, .08], [.1, .16], [.2, .3], [.3, .62], [.29, .8], [.17, .95], [.2, 1.02], [.16, 1.1], [.06, 1.28], [0, 1.32]], M + s * 1.75, 5.76, .3, 14, c);
  }
  { // Chapel: a plain gable of granite, the door under a wide arch, a niche with Saint Roch and a belfry of two arches
    const f = start(B, W, GABLE), L = f.length, M = L / 2, R = random(CHAPEL), A = 11.3, way = H(M, .05, 1.5, 3.25), niche = H(M, 5.55, .85, 1.35, .42), win = H(M, 7.35, 1.05, 1.9), S = 8.3; wall(f, 'ashlar', 0, L, -1, 5.2, [way], c, { depth: .4 }); wall(f, 'ashlar', 0, L, 5.2, S, [niche], c, { depth: .45 });
    // Around the window the gable is built in pieces, because it ends in two slopes
    const slope = u => S + (A - S) * (1 - Math.abs(u - M) / M), hood = [[0, S], [M - .53, slope(M - .53)]], right = [[M + .53, slope(M + .53)], [L, S]]; f.rect('glass', win.u, S, win.u + win.w, win.v + win.h, -.2, DARK); f.box('ashlar', win.u - .3, win.v, 0, win.u, win.v + win.h + .3, .06, c); f.box('ashlar', win.u + win.w, win.v, 0, win.u + win.w + .3, win.v + win.h + .3, .06, c); f.rect('glass', win.u, win.v, win.u + win.w, S, .015, DARK); for (const q of [.25, .5, .75]) f.box('wood', win.u + win.w * q - .025, win.v, -.1, win.u + win.w * q + .025, win.v + win.h, .05, FRAME, ''); for (const q of [.33, .66]) f.box('wood', win.u, win.v + win.h * q - .025, -.1, win.u + win.w, win.v + win.h * q + .025, .05, FRAME, '');
    for (const q of [hood, right]) under(f, 'ashlar', q, S, -.7, 0, c); under(f, 'ashlar', [[M - .53, slope(M - .53)], [M, A], [M + .53, slope(M + .53)]], win.v + win.h, -.7, 0, c); f.box('trim', win.u - .3, win.v + win.h, 0, win.u + win.w + .3, win.v + win.h + .28, .07, c); f.box('trim', win.u - .3, win.v - .2, 0, win.u + win.w + .3, win.v, .12, c, '');
    coping(f, [[-.35, S - .1], [M, A]], -.75, .22, .22, c); coping(f, [[M, A], [L + .35, S - .1]], -.75, .22, .22, c);
    door(f, way, OLIVE, R); f.box('trim', M - 1.6, 3.3, 0, M + 1.6, 3.5, .12, c, ''); arc(K, f, M, 3.1, 1.75, .04, .13); for (const s of both) { f.box('trim', M + s * 1.78 - .25, 2.95, 0, M + s * 1.78 + .25, 3.12, .16, c, ''); f.box('trim', M + s * .92 - .16, .05, 0, M + s * .92 + .16, 3.3, .05, c); } oval(K, f, M, 4, .34, .34, .06, 0); f.box('plaster', M - .2, 4.55, 0, M + .2, 4.8, .06, WHITE);
    f.rect('ashlar', niche.u, niche.v, niche.u + niche.w, niche.v + niche.h, -.43, K.dark); arc(K, f, M, 6.48, .5, .03, .07); f.box('trim', M - .6, 5.35, 0, M + .6, 5.55, .1, c, ''); K.statue(f, M, 5.56, -.18, 1.15, { hat: 1, staff: 1 });
    const g = f.shift(0, 0, -.1), y = 10.95, arches = both.map(s => H(M + s * .45, y + 1.35, .62, 1.3, .31)); for (const w of [0, -.75]) { const q = w ? new Frame(B, g.p(2 * M, 0, w), g.t.map(x => -x), g.n.map(x => -x)) : g; wall(q, 'ashlar', M - 1.1, M + 1.1, y - .6, y + 3.3, arches, c, { depth: .37 }); } for (const s of both) { plane(B, 'ashlar', [g.p(M + s * 1.1, y - .6, 0), g.p(M + s * 1.1, y + 3.3, 0), g.p(M + s * 1.1, y + 3.3, -.75), g.p(M + s * 1.1, y - .6, -.75)], g.t.map(x => x * s), c); bell(K, g, M + s * .45, y + 1.6, -.38, .24); g.box('trim', M + s * .95 - .13, y + .9, 0, M + s * .95 + .13, y + 2.9, .1, c, ''); }
    K.ring(g, M - 1.1, M + 1.1, 0, y + .75, scale(CORNICE, .25), -.75); K.ring(g, M - 1.1, M + 1.1, 0, y + 2.95, scale(CORNICE, .5), -.75); g.box('trim', M - 1.3, y + 3.3, -.95, M + 1.3, y + 3.45, .2, c, ''); for (const s of both) K.pinnacle(g, M + s * .98, y + 3.45, -.38, 1, .16); g.box('trim', M - .5, y + 3.45, -.7, M + .5, y + 3.95, -.05, c, ''); g.lathe('trim', [[.42, 0], [.36, .3], [.16, .55], [.22, .75], [.3, .95], [.14, 1.2], [.1, 1.35], [0, 1.45]], M, y + 3.95, -.38, 12, c); K.cross(g, M, y + 5.35, -.38, .95, c);
  }
}
