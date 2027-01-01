// Former convent of Santo Agostiño, long front on Rúa da Virxe da Cerca, from street pictures of 2023 and 2026 on Mapillary: granite, four rows of green windows, single and in pairs between
// flat strips, bars on the ground floor, a glazed attic over the southern third, the door with its steps, the planted strip behind a low wall and the two arched traffic lights.
import * as THREE from 'three/webgpu';
import { CORNICE, scale } from './baroque.js';
import { Frame } from '../engine/geometry.js';
import { H, on } from './chapels.js';
import { evergreen } from './dressing.js';
import { random, sash, wall } from './houses.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, GRAN = lin('#b3a68d', .35), BASE = lin('#a09581', .7), GREEN = lin('#3a7462'), POST = lin('#1a4a2e'), TILE = lin('#d9a083'), DARK = lin('#1a1d1d'), BUSH = lin('#7f9a4c');
const SOUTH = 43280828, NORTH = 1405713, A = [398.4, 26.1], M = [407.3, 2.6], N = [422, -37.4], Y = 261.4, EAVE = 278, ATTIC = 2.15;
// Windows along the whole front, metres from the south corner: single ones, and pairs
const ONE = [6.8, 10.4, 19.2, 48, 57.2, 60.8], TWO = [14.9, 23.2, 28.4, 33.5, 38.5, 43.5, 52.6, 65.2];
const ROWS = [[1.9, 1.85], [5.5, 2.45], [9.7, 2.35], [13.5, 1.65]], DOOR = 23.2, YARD = [[412.6, -4.7], [421.9, -30]], MASTS = [[418.2, -7.5, .93, -.36], [423.4, 4.5, -.93, .36]];
// Kerbs of the bus bays and of the parking bay beside the convent, from the aerial picture of IGN
export const virxeSurface = fill => { fill([[402.2, 38, 404.6, 30.5, 405.8, 25.8, 406.3, 18.7, 408.8, 11.6, 413.2, 2.1, 424.3, 4, 421.2, 11.6, 418.9, 18.7, 416, 25.8, 414.1, 30.5, 411.3, 38]], 'asphalt'); fill([[419.9, -18.5, 422.3, -28.4, 425, -38, 429, -40, 424, -18]], 'asphalt'); fill([[424, -8, 431, -9.5, 435.6, -24, 439, -37.5, 434, -40]], 'asphalt'); };
export function planResidencia(W) {
  for (const b of W.buildings) if (b.id === SOUTH || b.id === NORTH) { const s = b.skip, mine = on(b.id === SOUTH ? [M, A] : [N, M]); b.skip = q => mine(q) || !!s?.(q); if (b.id === NORTH) { b.h = EAVE - b.y; b.fit = b.done = 1; } }
  W.city.wall = W.city.wall.filter(([x, z]) => !(x > 396 && x < 424 && z > -40 && z < 26.5));
  const [p, q] = YARD, l = Math.hypot(q[0] - p[0], q[1] - p[1]); for (let s = 0; s < l; s += .4) W.disc(p[0] + (q[0] - p[0]) * s / l, p[1] + (q[1] - p[1]) * s / l, .3); for (const [x, z] of MASTS) W.disc(x, z, .25);
}
export function residencia(B, K, W, c) {
  K.c = c; const R = random(1405), fine = K.fine, y = W.ground(...M), v0 = Y - y, ground = (f, u) => { const p = f.p(u, 0, .6); return W.ground(p[0], p[2]) - y; };
  const LS = Math.hypot(M[0] - A[0], M[1] - A[1]), parts = [[Frame.wall(B, ...A, ...M, y), 0, LS], [Frame.wall(B, ...M, ...N, y), LS, LS + Math.hypot(N[0] - M[0], N[1] - M[1])]];
  for (const [f, from, to] of parts) {
    const L = to - from, win = [...ONE.map(u => [u, 1.25]), ...TWO.flatMap(u => [[u - .88, 1.02], [u + .88, 1.02]])].filter(([u]) => u > from && u < to).map(([u, w]) => [u - from, w]), door = DOOR > from && DOOR < to ? H(DOOR - from, v0 + .55, 1.9, 3.2) : null, slit = from ? null : H(2.7, v0 + 5.4, 1, 6.4, .5);
    const holes = ROWS.flatMap(([v, h], r) => win.filter(([u]) => r || !door || Math.abs(u - DOOR + from) > 1.5).map(([u, w]) => ({ ...H(u, v0 + v, r === 3 ? w * .88 : w, h), r }))); if (door) holes.push(door); if (slit) holes.push(slit);
    wall(f, 'ashlar', 0, L, v0 - 1.5, v0 + 4.65, holes.filter(h => h.v < v0 + 4.6), BASE, { depth: .34 }); for (const [a, b] of slit ? [[0, 4.6], [4.6, L]] : [[0, L]]) wall(f, 'ashlar', a, b, v0 + 4.65, EAVE - y, holes.filter(h => h.v > v0 + 4.6 && h.u > a && h.u < b), GRAN, { depth: .34 });
    for (const h of holes) { if (h === door || h === slit) continue; sash(f.shift(0, 0, -.12), h, GREEN, R, { rows: h.r === 1 || h.r === 2 ? 4 : 3, leaves: h.w > 1.2 ? 2 : 1 }); f.box('trim', h.u - .14, h.v - .16, 0, h.u + h.w + .14, h.v, .13, c, '');
      if (h.r === 2) { f.box('trim', h.u - .16, h.v + h.h + .1, 0, h.u + h.w + .16, h.v + h.h + .24, .16, c, ''); f.box('trim', h.u - .12, h.v + h.h, 0, h.u + h.w + .12, h.v + h.h + .1, .05, c, ''); }
      if (!h.r) { for (let u = h.u + .1; u < h.u + h.w; u += .17) f.box('iron', u - .01, h.v, -.06, u + .01, h.v + h.h, -.04, GREEN, ''); for (const k of [.12, .5, .88]) f.box('iron', h.u, h.v + h.h * k, -.065, h.u + h.w, h.v + h.h * k + .03, -.035, GREEN, ''); } }
    // String course, flat strips on both sides of the pairs, band below the last row, main cornice
    f.mould('trim', [[0, 0], [.1, .05], [.14, .16], [.14, .24], [0, .3]], 0, L, v0 + 4.55, c); f.box('trim', 0, v0 + 12.85, 0, L, v0 + 13.05, .12, c, ''); f.mould('trim', scale(CORNICE, .8, .75), 0, L, EAVE - y - .62, c);
    for (const t of TWO) for (const s of [-1.78, 1.78]) { const u = t + s - from; if (u > .3 && u < L - .3) { f.box('ashlar', u - .2, v0 + 4.85, 0, u + .2, v0 + 12.85, .09, GRAN, ''); f.box('trim', u - .25, v0 + 11.95, .09, u + .25, v0 + 12.85, .17, c, ''); } }
    // Cables under the string course
    for (const d of [0, .16]) { let p = [0, v0 + 4.2 - d, .1]; const n = Math.round(L / 3); for (let i = 1; i <= n; i++) { const q = [L * i / n, v0 + 4.2 - d + (R() - .5) * .14, .1]; K.rod(f, p, q, .014, 'iron', 3, DARK); p = q; } }
    if (slit) { f.rect('pane', slit.u, slit.v, slit.u + slit.w, slit.v + slit.h, -.3, [1, 1, 1, .4]); for (let u = .12; u < 1; u += .16) f.box('iron', slit.u + u - .01, slit.v, -.16, slit.u + u + .01, slit.v + slit.h, -.14, DARK, ''); for (let v = .3; v < slit.h; v += .55) f.box('iron', slit.u, slit.v + v, -.165, slit.u + slit.w, slit.v + v + .025, -.135, DARK, ''); f.box('ashlar', 4.6, v0 + 4.85, 0, 5, v0 + 12.85, .09, GRAN, ''); }
    if (door) { const d = door, m = d.u + d.w / 2; f.box('paint', d.u, d.v, -.26, d.u + d.w, d.v + 2.35, -.2, GREEN, ''); for (const a of [.06, 1]) for (const [p, q] of [[.15, .95], [1.1, 2.2]]) f.box('paint', d.u + a, d.v + p, -.2, d.u + a + .84, d.v + q, -.16, lin('#27564a'), ''); f.rect('pane', d.u, d.v + 2.4, d.u + d.w, d.v + d.h, -.26, [1, 1, 1, .4]); for (let u = .1; u < d.w; u += .2) f.box('iron', d.u + u - .012, d.v + 2.35, -.22, d.u + u + .012, d.v + d.h, -.2, GREEN, ''); f.box('trim', d.u - .3, d.v + d.h, 0, d.u + d.w + .3, d.v + d.h + .25, .16, c, '');
      const g = ground(f, m) , n = Math.max(2, Math.round((d.v - g) / .17)); for (let i = 0; i < n; i++) f.box('slabs', m - 1.9, g - .3, 0, m + 1.9, d.v - (d.v - g) * i / n, .9 + .34 * (i + 1), c, ''); for (const s of [-1.8, 1.8]) { K.rod(f, [m + s, d.v, .15], [m + s, d.v + 1, .15], .025, 'iron', 6, DARK); K.rod(f, [m + s, g, .9 + .34 * n], [m + s, g + 1, .9 + .34 * n], .025, 'iron', 6, DARK); for (const h of [.5, 1]) K.rod(f, [m + s, d.v + h, .15], [m + s, g + h, .9 + .34 * n], .025, 'iron', 6, DARK); } }
  }
  // Attic storey over the southern part: windows side by side under a tile roof
  { const e = EAVE - y, D = 9, room = (f, L) => { const n = Math.round(L / 1.95), d = L / n; wall(f, 'ashlar', 0, L, e - .05, e + ATTIC, Array.from({ length: n }, (_, i) => H(d * (i + .5), e + .45, d - .4, 1.3)), GRAN, { depth: .2 }); for (let i = 0; i < n; i++) { const h = H(d * (i + .5), e + .45, d - .4, 1.3); sash(f, h, GREEN, R, { rows: 2, leaves: 2 }); } f.mould('trim', scale(CORNICE, .5, .4), 0, L, e + ATTIC - .3, c); };
    const f = parts[0][0].shift(.35, 0, -.5), L = LS - .7, p = f.p(0, 0, 0), q = f.p(0, 0, -6), r = f.p(L, 0, 0), s = f.p(L, 0, -6); room(f, L); room(Frame.wall(B, q[0], q[2], p[0], p[2], y), 6); room(Frame.wall(B, r[0], r[2], s[0], s[2], y), 6);
    const P = [[-.45, .45], [L + .45, .45], [L + .45, -D], [-.45, -D]].map(([u, w]) => f.p(u, e + ATTIC + .05 + (.45 - w) * .22, w)); B.poly('roof', P, [[0, 0], [L + .9, 0], [L + .9, D], [0, D]], TILE, [f.n[0] * .21, .97, f.n[2] * .21]); f.box('roof', -.45, e + ATTIC - .06, .3, L + .45, e + ATTIC + .05, .45, TILE, ''); }
  // South side beside the stair: one tall barred window
  { const a = [398.4 - 8, 26.1 - 2.89], g = Frame.wall(B, ...a, ...A, y), L = g.length, h = H(L - 3.4, v0 + 6.4, 1.5, 4.2); g.box('trim', h.u - .25, h.v - .25, .01, h.u + h.w + .25, h.v + h.h + .25, .07, c, ''); g.rect('pane', h.u, h.v, h.u + h.w, h.v + h.h, .075, [1, 1, 1, .4]); for (let u = .1; u < h.w; u += .2) g.box('iron', h.u + u - .01, h.v, .09, h.u + u + .01, h.v + h.h, .11, DARK, ''); for (let v = .3; v < h.h; v += .6) g.box('iron', h.u, h.v + v, .088, h.u + h.w, h.v + v + .03, .115, DARK, ''); }
  // Low wall with clipped shrubs behind it
  { const [p, q] = YARD, l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.ceil(l / 3); for (let i = 0; i < n; i++) { const P = t => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t], a = P(i / n), b = P((i + 1) / n), g = Math.min(W.ground(...a), W.ground(...b)), f = Frame.wall(B, ...a, ...b, g); f.box('ashlar', 0, -.3, -.3, f.length, .82, 0, BASE, ''); f.box('trim', 0, .82, -.34, f.length, .94, .04, c, ''); }
    const t = [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; for (let s = 1; s < l - .6; s += 1.15 + R() * .9) { const k = 1 + R() * .5, x = p[0] + t[0] * s + t[1] * k, z = p[1] + t[1] * s - t[0] * k, r = .55 + R() * .3; evergreen(B, x, W.ground(x, z) - .1, z, r, 1.15 + R() * .35, BUSH); } }
  // Traffic lights on green masts that arch over the roadway
  for (const [x, z, dx, dz] of MASTS) { const f = new Frame(B, [x, W.ground(x, z), z], [dx, 0, dz], [-dz, 0, dx]); K.rod(f, [0, 0, 0], [0, 4.2, 0], .09, 'paint', 9, POST); let p = [0, 4.2, 0]; for (let i = 1; i <= 8; i++) { const a = i / 8 * Math.PI / 2, q = [1.7 * (1 - Math.cos(a)), 4.2 + 1.6 * Math.sin(a), 0]; K.rod(f, p, q, .075, 'paint', 8, POST); p = q; } K.rod(f, p, [3.7, 5.85, 0], .065, 'paint', 8, POST);
    for (const [u, v] of [[3.8, 5.25], [.02, 2.3]]) { f.box('paint', u - .17, v, -.16, u + .17, v + 1, .16, lin('#1b2420'), ''); for (const s of [-1, 1]) for (const [i, col] of ['#173d26', '#4a3812', '#c8301f'].entries()) { const g = s > 0 ? f.shift(0, 0, .165) : new Frame(B, f.p(0, 0, -.165), f.t.map(k => -k), f.n.map(k => -k)); g.box('paint', s * u - .1, v + .07 + i * .31, 0, s * u + .1, v + .27 + i * .31, .012, lin(col), ''); } } }
}
