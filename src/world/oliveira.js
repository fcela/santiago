// Ruela da Oliveira and its small square, from street pictures of 2019 on Mapillary: the white north side of the school with the arched passage to Praza do Irmán Gómez,
// the green gate in the old wall beside the church of Santa María do Camiño, and the white house with a granite-framed shop window.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { H, arc, on } from './chapels.js';
import { random, sash, surround, wall } from './houses.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const SCHOOL = 98005707, SHOP = 99091163, NORTH = [[437.6, -90], [406.2, -97]], COURT = [[403.4, -83.6], [407.3, -82.9]], SIDE = [[408.9, -115.3], [412, -125.7]], REST = [[411.95, -125.75], [413.9, -135.7]], GATE = [[408.13, -110.84], [408.78, -114.27]];
const WHITE = lin('#d6d8d6', .8), PLINTH = lin('#8b8679', .7), DARK = lin('#6f6d66', .8), LEAF = lin('#3d7079'), GREEN = lin('#1c3d2f'), MOSS = lin('#66703a', .6);
// Passage: its axis from the lane to the court, half its width and the height where the vault starts
const IN = [408.75, -96.45], OUT = [405.4, -83.25], HALF = 1.6, SPRING = 2.45, LONG = Math.hypot(OUT[0] - IN[0], OUT[1] - IN[1]), AX = [(OUT[0] - IN[0]) / LONG, (OUT[1] - IN[1]) / LONG];
const T = { 192521844: [403.5, -97.6, 0, '#dcdcd6', { g: 3.3, G: 'G.21:2#1f4238 W.7:1#55757d', U: ['w2:1.05', 'w2:1.05'], t: 's', f: '#55757d' }] };
export function planOliveira(W) {
  planTerrace(W, T); W.barriers = W.barriers.filter(q => Math.hypot(q.p[0] - GATE[0][0], q.p[1] - GATE[0][1]) > .3);
  const b = W.buildings.find(b => b.id === SCHOOL), s = W.buildings.find(b => b.id === SHOP); for (const [b_, edges] of [[b, [NORTH, COURT]], [s, [SIDE, REST]]]) if (b_) { const old = b_.skip, e = edges.map(on); b_.skip = q => e.some(k => k(q)) || !!old?.(q); }
  // The ground inside runs evenly from one end to the other, and the way through is open
  const g = [W.survey(IN[0] - AX[0], IN[1] - AX[1]), W.survey(OUT[0] + AX[0], OUT[1] + AX[1])], local = (x, z) => [(x - IN[0]) * AX[0] + (z - IN[1]) * AX[1], (z - IN[1]) * AX[0] - (x - IN[0]) * AX[1]];
  W.cuts.push({ b: [400, -99, 412, -80], f(x, z, h) { const [u, v] = local(x, z); return u < -.8 || u > LONG + .8 || Math.abs(v) > 2.6 ? h : g[0] + (g[1] - g[0]) * Math.max(0, Math.min(1, u / LONG)); } });
  for (let u = -.9; u <= LONG + .9; u += .2) for (let v = -HALF + .2; v <= HALF - .2; v += .2) { const c = W.cell(IN[0] + AX[0] * u - AX[1] * v, IN[1] + AX[1] * u + AX[0] * v); if (c >= 0) W.solid[c] = 0; }
  for (let i = 0; i <= 9; i++) W.disc(GATE[0][0] + (GATE[1][0] - GATE[0][0]) * i / 9, GATE[0][1] + (GATE[1][1] - GATE[0][1]) * i / 9, .3);
}
export function oliveira(B, K, W, c) {
  K.c = c; terrace(B, K, W, c, T); const b = W.buildings.find(b => b.id === SCHOOL), s = W.buildings.find(b => b.id === SHOP);
  if (b) {
    const y = W.ground(IN[0], IN[1] - 1), f = Frame.wall(B, ...NORTH[0], ...NORTH[1], y).shift(0, 0, .03), L = f.length, top = b.y + b.h - y, R = random(SCHOOL), way = { u: L - 2.55 - HALF, v: -.1, w: HALF * 2, h: SPRING + HALF + .1, arch: HALF };
    // Columns of windows, measured from the end with the arch; the lower rows are smaller, and basement openings show where the street falls away
    const cols = [6.1, 9.7, 13, 15.3, 18.9, 22.4, 25.9, 29.4].map(u => L - u), small = cols.map(u => H(u, 2, 1, 1.25)), rows = [5.5, 8.9, 12.3].map(v => cols.map(u => H(u, v, 1.15, 1.95))), over = [5.5, 8.9].map(v => H(L - 2.55, v, 1.25, 2.05)), base = cols.slice(1).map(u => H(u, .1, 1.1, .85));
    wall(f, 'plaster', 0, L, -4, 4.6, [way, ...small], WHITE, { depth: .25 }); wall(f, 'plaster', 0, L, 4.6, top, [...rows.flat(), ...over], WHITE, { depth: .2 });
    for (const h of small) { sash(f, h, LEAF, R, { rows: 2 }); surround(f, h, c, .14, .025); } for (const h of [...rows.flat(), ...over]) { sash(f, h, LEAF, R, { rows: 4 }); surround(f, h, c, .15, .03); }
    f.box('fine', 0, -4, 0, way.u - .35, 1.3, .06, PLINTH, ''); f.box('trim', 0, 1.3, 0, way.u - .35, 1.42, .1, PLINTH, ''); for (const h of base) { f.box('paint', h.u, h.v, .06, h.u + h.w, h.v + h.h, .075, GREEN, ''); surround(f.shift(0, 0, .05), h, c, .12, .03); }
    f.box('trim', 0, 4.42, 0, L, 4.56, .07, DARK); arc(K, f, way.u + HALF, SPRING, HALF + .17, .03, .17, 20); for (const u of [way.u - .34, way.u + way.w]) f.box('ashlar', u, -.6, 0, u + .34, SPRING, .1, c);
    // The bay over the arch stands slightly forward, with a granite edge at the corner and a flat top below the eave
    const out = f.shift(0, 0, .12); for (const [a, e, p, q] of [[L - 4.7, L - 3.2, 4.6, 12.9], [L - 1.9, L, 4.6, 12.9], [L - 3.2, L - 1.9, 11.1, 12.9]]) out.box('plaster', a, p, -.12, e, q, 0, lin('#bcbcb7', .9), ''); f.box('trim', L - 4.8, 12.9, 0, L + .05, 13.08, .3, DARK, ''); for (let v = -.6, i = 0; v < 12.8; v += .5, i++) f.box('ashlar', L - (i % 2 ? .3 : .5), v, .1, L + .02, Math.min(12.9, v + .5), .15, c, '');
    f.box('metal', L - 14.2, -1, 0, L - 14.1, top - .2, .1, DARK, ''); f.box('trim', 0, top - .18, 0, L, top, .22, c);
    // Vault of the passage and the arch towards the court
    const q = Frame.wall(B, ...COURT[0], ...COURT[1], W.ground(OUT[0], OUT[1] + 1)), l = q.length, hole = { u: l / 2 - HALF, v: -.1, w: HALF * 2, h: SPRING + HALF + .1, arch: HALF }, high = b.y + b.h - q.o[1], win = [6, 9.6].map(v => H(l / 2, v, 1.15, 1.9)); wall(q, 'plaster', 0, l, -1.5, high, [hole, ...win], WHITE, { depth: .25 }); arc(K, q, l / 2, SPRING, HALF + .12, .03, .13, 18); for (const h of win) { sash(q, h, LEAF, R, { rows: 4 }); surround(q, h, c, .15, .03); }
    const ring = [[-HALF, -.4], [-HALF, SPRING], ...Array.from({ length: 13 }, (_, i) => [-Math.cos(Math.PI * i / 12) * HALF, SPRING + Math.sin(Math.PI * i / 12) * HALF]).slice(1), [HALF, -.4]], g0 = y, g1 = q.o[1], N = 6, at = (k, [v, h]) => [IN[0] + AX[0] * LONG * k - AX[1] * v, g0 + (g1 - g0) * k + h, IN[1] + AX[1] * LONG * k + AX[0] * v];
    for (let i = 0; i < N; i++) for (let j = 1; j < ring.length; j++) { const [p, r] = [ring[j - 1], ring[j]], d = Math.hypot(r[0] - p[0], r[1] - p[1]), n = [r[1] - p[1], p[0] - r[0]].map(v => v / d), low = j === 1 || j === ring.length - 1, P = [at(i / N, p), at((i + 1) / N, p), at((i + 1) / N, r), at(i / N, r)], m = [-AX[1] * n[0], n[1], AX[0] * n[0]]; B.poly(low ? 'fine' : 'plaster', P, [[i * 2.2, 0], [i * 2.2 + 2.2, 0], [i * 2.2 + 2.2, d], [i * 2.2, d]], low ? PLINTH : WHITE, m); }
    K.rod(f, [way.u + HALF, 4, -3], [way.u + HALF, 3.55, -3], .015, 'iron', 4); f.lathe('glass', [[.08, 0], [.15, .25], [.15, .27]], way.u + HALF, 3.3, -3, 6, [.8, .78, .7, .5]);
  }
  if (s) { // Plain side of the house at the corner of Casas Reais: rough grey base, one window and a stone-framed door near the square, a small window high up
    const e = b_ => { const r = s.r[0], n = r.length; let m = 1e9, k = b_; for (let i = 0; i < n; i += 2) { const p = [r[i], r[i + 1]], q = [r[(i + 2) % n], r[(i + 3) % n]]; for (const [u, v] of [[p, q], [q, p]]) { const d = Math.hypot(u[0] - b_[0][0], u[1] - b_[0][1]) + Math.hypot(v[0] - b_[1][0], v[1] - b_[1][1]); if (d < m) { m = d; k = [u, v]; } } } return k; }, y = W.ground(SIDE[0][0] + .8, SIDE[0][1]), R = random(SHOP), pale = lin('#e4e4e0'), rough = lin('#77766f', .8);
    for (const [k, low, up] of [[SIDE, [H(1.9, .95, 1.5, 1.85), H(4.6, 0, 1.05, 2.6)], [H(8.4, 3.8, 1, 1.6)]], [REST, [], []]]) { const f = Frame.wall(B, ...e(k)[0], ...e(k)[1], y).shift(0, 0, .02), L = f.length, hi = s.y + s.h - y;
      const part = (a, z) => low.map(h => ({ ...h, v: Math.max(h.v, a), h: Math.min(h.v + h.h, z) - Math.max(h.v, a) })).filter(h => h.h > .02); wall(f, 'plaster', 0, L, -1.2, 1.55, part(-1.2, 1.55), rough, { depth: .22 }); wall(f, 'plaster', 0, L, 1.55, hi, [...part(1.55, hi), ...up], pale, { depth: .22 }); for (const h of [...low, ...up]) surround(f, h, c, .2, .04, h.v > .5);
      if (low.length) { sash(f, low[0], pale, R, { leaves: 1, rows: 1 }); const d = low[1]; f.rect('glass', d.u, 2.1, d.u + d.w, 2.6, -.15, [.7, .8, .75, .4]); f.box('paint', d.u, 0, -.2, d.u + d.w, 2.1, -.14, pale, ''); f.lathe('trim', [[.17, -.2], [.17, .45], [.12, .6], [0, .64]], 5.7, .1, .2, 8, c); sash(f, up[0], pale, R, {}); } } }
  { // Old wall with the double gate, moss on its top, and guard stones
    const f = Frame.wall(B, ...GATE[0], ...GATE[1], W.ground(409, -112.5)), L = f.length, a = .95, e = 3.05, old = lin('#8f846e', .8); for (const [p, q, v0, v1] of [[0, a, -.5, 3.25], [e, L, -.5, 3.25], [a, e, 2.75, 3.25]]) f.box(p ? 'ashlar' : 'rubble', p, v0, -.3, q, v1, .1, old, ''); f.box('ashlar', a - .32, -.5, -.3, a, 2.8, .16, c, ''); f.box('trim', a - .4, 2.72, -.3, e + .3, 3.02, .17, c, ''); f.box('trim', -.1, 3.25, -.38, L + .1, 3.42, .2, MOSS, '');
    f.box('paint', a, .02, -.12, e, 2.74, -.06, GREEN, ''); for (let u = a + .02; u < e; u += .21) f.box('paint', u, .02, -.06, u + .012, 2.74, -.05, lin('#0f231b'), ''); f.box('paint', (a + e) / 2 - .05, .02, -.06, (a + e) / 2 + .05, 2.74, -.03, GREEN, ''); for (let i = 0; i < 9; i++) K.ball(f, .2 + i * .4, 3.46, -.05 + (i % 3) * .06, .16 + (i % 4) * .04, 6, .6, lin(['#4b6a2c', '#5b7a32', '#6d7f3a'][i % 3], .3));
    f.lathe('trim', [[.26, 0], [.25, .3], [.17, .5], [0, .58]], L - .12, -.1, .24, 8, c); const g = Frame.wall(B, 405.9, -100.5, 408.9, -109.5, W.ground(409.2, -109)); g.box('trim', g.length - 1.15, -.4, 0, g.length - .1, .62, .5, c, ''); }
  // Round kerb of the square, following the slope
  for (let i = 0; i < 40; i++) { const [p, q] = [i, i + 1].map(k => { const a = Math.PI * k / 20; return [418.5 + Math.cos(a) * 4.9, -105.6 + Math.sin(a) * 4.9]; }); if (W.blocked(...p) || W.blocked(...q)) continue; const f = Frame.wall(B, ...q, ...p, (W.ground(...p) + W.ground(...q)) / 2); f.box('trim', 0, -.3, -.3, f.length, .11, 0, c, ''); }
}
