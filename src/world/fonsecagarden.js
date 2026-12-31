// Garden on the west side of the Colexio de Fonseca, from panoramas of October 2026 on Mapillary: the low wall with granite piers and a railing along the Travesa de Fonseca, the gate
// with its pediment, the white side of the college with granite corners, and the north wing with a band of windows over a hedge.
// The trees hide the middle of the white side, so the spacing of its windows is approximate.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { CORNICE, scale } from './baroque.js';
import { H, arc, on } from './chapels.js';
import { random, railing, sash, surround, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, ID = 2716460, WEST = [[-4.66, 128.58], [-1.46, 167.94]], NORTH = [[-48.11, 136.9], [-10.92, 133.71]], RAIL = [[-41.7, 166.4], [-1.5, 167.9]], TOP = 258.56;
const LIME = lin('#e8e6df'), CREAM = lin('#c9bd9f'), OLD = lin('#6f6a5f'), STONE = lin('#a3937a'), JOIN = lin('#3c5a48'), WOOD = lin('#8a5a34'), IRON = lin('#1d2021'), GATE = [3.7, 6.5];
export function planFonsecaGarden(W) {
  const b = W.buildings.find(b => b.id === ID); if (b) { const s = b.skip, t = [WEST, NORTH].map(on); b.skip = q => t.some(k => k(q)) || !!s?.(q); }
  const gone = [[-32, 158], [-26, 158]]; W.trees = W.trees.filter(t => !gone.some(([x, z]) => Math.hypot(t[0] - x, t[1] - z) < 1.5));
  W.barriers = W.barriers.filter(q => !(q.k === 'fence' && Math.hypot(q.p[0] - RAIL[0][0], q.p[1] - RAIL[0][1]) < .5)); W.barriers.push({ k: 'hedge', h: 1.9, p: [-39, 139, -13, 136.6] });
  const [a, e] = RAIL, L = Math.hypot(e[0] - a[0], e[1] - a[1]); for (let u = 0; u <= L; u += .5) if (u < GATE[0] + .5 || u > GATE[1] - .5) W.disc(a[0] + (e[0] - a[0]) * u / L, a[1] + (e[1] - a[1]) * u / L, .35);
}
export function fonsecaGarden(B, K, W, c) {
  K.c = c; const R = random(41);
  { // Boundary: seen from the street the wall runs from the college (left) to the Rúa de San Clemente (right)
    const f = Frame.wall(B, ...RAIL[1], ...RAIL[0], 0), g = Frame.wall(B, ...RAIL[0], ...RAIL[1], 0), L = f.length, G = u => { const p = f.p(u, 0, 0); return W.ground(p[0], p[2]); }, a = L - GATE[1], e = L - GATE[0], SOLID = 5;
    const pier = u => { const y = G(u); f.box('ashlar', u - .3, y - .6, -.3, u + .3, y + 2.15, .3, OLD, ''); f.box('trim', u - .36, y + 2.15, -.36, u + .36, y + 2.3, .36, OLD, ''); f.box('trim', u - .28, y + 2.3, -.28, u + .28, y + 2.38, .28, OLD, ''); };
    const run = (p, q) => { const n = Math.max(1, Math.round((q - p) / 3.7)), s = (q - p) / n; for (let i = 0; i <= n; i++) pier(p + s * i); for (let i = 0; i < n; i++) { const u0 = p + s * i + .3, u1 = p + s * (i + 1) - .3, y = Math.min(G(u0), G(u1)), t = Math.max(G(u0), G(u1)) + .75; f.box('rubble', u0, y - .8, -.22, u1, t - .12, .22, OLD, ''); f.box('trim', u0, t - .12, -.26, u1, t, .26, OLD, ''); for (const v of [.12, 1.12]) f.box('iron', u0, t + v, -.02, u1, t + v + .04, .02, IRON, ''); for (let u = u0 + .08; u < u1; u += .13) { f.box('iron', u - .009, t, -.009, u + .009, t + 1.3, .009, IRON, 'b'); } } };
    { const y = Math.min(G(0), G(SOLID)); f.box('rubble', 0, y - .8, -.25, SOLID, y + 2.1, .25, OLD, ''); f.box('trim', 0, y + 2.1, -.3, SOLID, y + 2.22, .3, OLD, ''); } run(SOLID, a - .1); run(e + .1, L);
    // Gate: two broad piers, a round arch filled with stone over the lintel, and a pediment
    const y = G((a + e) / 2), m = (a + e) / 2, w = e - a, D = .42; for (const F of [f.shift(0, y, D), g.shift(L - 2 * m, y, D)]) { const u0 = m - w / 2, u1 = m + w / 2, door = H(m, 0, 1.5, 2.55); wall(F, 'ashlar', u0, u1, -.6, 3.75, [door], OLD, { depth: D }); F.mould('trim', scale(CORNICE, .32), u0 - .1, u1 + .1, 2.95, OLD); arc(K, F, m, 3.02, .62, .02, .07, 14); for (const s of [-1, 1]) { F.box('trim', s < 0 ? u0 - .05 : u1 - .55, 0, 0, s < 0 ? u0 + .55 : u1 + .05, 2.9, .07, OLD, ''); }
      const P = [[u0 - .1, 3.7], [u1 + .1, 3.7], [m + .35, 4.45], [m - .35, 4.45]]; B.poly('ashlar', P.map(p => F.p(...p, 0)), P, OLD, F.n); for (const [p, q] of [[P[0], P[3]], [P[3], P[2]], [P[2], P[1]]]) K.rod(F, [...p, .02], [...q, .02], .11, 'trim', 6); }
    { const T = [[m - w / 2 - .1, 3.7], [m - .35, 4.45], [m + .35, 4.45], [m + w / 2 + .1, 3.7]]; for (let i = 0; i < 3; i++) { const [p, q] = [T[i], T[i + 1]], v = [f.p(p[0], y + p[1], D), f.p(q[0], y + q[1], D), f.p(q[0], y + q[1], -D), f.p(p[0], y + p[1], -D)]; B.quad('ashlar', ...v, 0, 0, 1.4, D * 2, OLD, [0, 1, 0]); B.quad('ashlar', v[3], v[2], v[1], v[0], 0, 0, 1.4, D * 2, OLD, [0, 1, 0]); } for (const [u, s] of [[m - w / 2, -1], [m + w / 2, 1]]) { const v = [f.p(u, y - .6, D), f.p(u, y - .6, -D), f.p(u, y + 3.75, -D), f.p(u, y + 3.75, D)]; B.quad('ashlar', ...(s > 0 ? v : v.reverse()), 0, 0, D * 2, 4.3, OLD, f.t.map(x => x * s)); } }
  }
  { // White side of the college
    const y = 249.1, f = Frame.wall(B, ...WEST[0], ...WEST[1], y), L = f.length, HI = TOP - y, cols = [3.6, 7.6, 11.4, 13.2, 17, 18.8, 22.6, 24.4, 28.2, 30, 34, 37].map(d => L - d), mid = cols.map(u => H(u, 4.15, 1.04, 1.5)), top = cols.map(u => H(u, 7.05, 1.04, 1.45)); top[1] = H(cols[1], 6.4, 1.04, 2.1); const low = [3.6, 11.4, 18.8, 28.2].map(d => H(L - d, 1, .8, .9));
    wall(f, 'plaster', 0, L, -5, 3, low, LIME, { depth: .3 }); wall(f, 'plaster', 0, L, 3, 6.2, mid, LIME, { depth: .3 }); wall(f, 'plaster', 0, L, 6.2, HI, top, LIME, { depth: .3 });
    for (const h of [...low, ...mid, ...top]) { sash(f, h, h.v > 6 ? JOIN : h.v > 3 ? WOOD : JOIN, R, { back: .2, leaves: 2, rows: h.v > 3 ? 4 : 2 }); surround(f, h, STONE, .18, .03, h.v < 3); } for (const [hs, foot] of [[mid, 3.45], [top, 6.4]]) for (const h of hs) if (h.v > foot + .1) f.box('ashlar', h.u - .18, foot, 0, h.u + h.w + .18, h.v, .03, STONE, '');
    { const u = cols[1]; f.box('trim', u - 1, 6.18, 0, u + 1, 6.36, .75, STONE, ''); for (const s of [-.8, .6]) f.box('trim', u + s, 5.8, 0, u + s + .2, 6.18, .5, STONE, ''); railing(f, u - .95, u + .95, 6.36, 0, .7, .98, IRON); }
    f.box('ashlar', L - 1.9, -5, 0, L, HI, .05, STONE, ''); f.box('ashlar', 0, -5, 0, L - 1.9, -1.1, .08, STONE, ''); f.mould('trim', scale(CORNICE, .35), 0, L, HI - .28, STONE, false);
  }
  { // North wing: a band of small windows in groups of three under the eaves, larger ones below, behind the hedge
    const y = 246.2, f = Frame.wall(B, ...NORTH[0], ...NORTH[1], y), L = f.length, HI = TOP - y, n = 6, s = L / n, up = [], low = []; for (let i = 0; i < n; i++) for (const k of [-1, 0, 1]) { up.push(H(s * (i + .5) + k * 1.55, HI - 3, 1.3, 1.15)); low.push(H(s * (i + .5) + k * 1.7, HI - 7.1, 1.2, 1.9)); }
    wall(f, 'ashlar', 0, L, -4, HI - 4, low, CREAM, { depth: .25 }); wall(f, 'ashlar', 0, L, HI - 4, HI, up, CREAM, { depth: .25 }); for (const h of [...up, ...low]) { sash(f, h, h.w > 1.25 ? IRON : JOIN, R, { back: .18, leaves: 2, rows: h.w > 1.25 ? 1 : 3 }); f.box('trim', h.u - .1, h.v - .12, 0, h.u + h.w + .1, h.v, .09, STONE, ''); } f.mould('trim', scale(CORNICE, .35), 0, L, HI - .28, STONE, false);
  }
  // Old stones laid out on the lawn
  for (const [x, z, w, h, a] of [[-24, 160, .5, .5, .3], [-21.5, 157.5, .35, .8, .1], [-19, 161, .6, .35, .8], [-16.5, 156, .4, .6, .5], [-14, 159.5, .55, .4, 1.1], [-27, 162, .35, .55, .2], [-18, 153, .5, .45, .9], [-29, 156, .4, .7, .4]]) { const f = new Frame(B, [x, W.ground(x, z), z], [1, 0, 0], [0, 0, 1]).turn(a); f.box('carved', -w, -.2, -w * .7, w, h, w * .7, OLD, ''); W.disc(x, z, .4); }
}
