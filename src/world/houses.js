// Ordinary buildings: from an outline, a height and a roof skeleton to walls with real openings.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { horreo, shelter } from './small.js';
const lin = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
export const random = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const pick = (R, a) => a[R() * a.length | 0], tone = (c, k, a = 0) => [c[0] * k, c[1] * k, c[2] * k, a];
export const C = {
  granite: ['#9a917d', '#a3997f', '#8f8979', '#a69c86'].map(lin), white: ['#e6e2d8', '#dedacd', '#e9e4d6', '#d9d6cc'].map(lin), warm: ['#d9c9a3', '#d2b98a', '#cfa98a', '#c9c5a4', '#b9c4c1', '#d8c3b0'].map(lin), block: ['#cfc4ae', '#d9d2c2', '#b8a68c', '#a9785e', '#c8b8a2', '#9fb0b8', '#d6c08e', '#b7b2a8'].map(lin),
  frame: ['#f1eee6', '#f1eee6', '#f1eee6', '#ebe7db'].map(lin), dark: ['#2f4a3a', '#5a2f22', '#33404a', '#6a4a30', '#274b46', '#7b2d26'].map(lin), wood: ['#5a4030', '#4a3426', '#6b4d38', '#2f4a3a', '#54301f'].map(lin), iron: lin('#17181a'), steel: lin('#8c9094'), roof: ['#ffffff', '#f0e2d4', '#ffe8d8', '#e2d8cc'].map(lin),
};
// Wall between u0 and u1, v0 and v1, with rectangular openings { u, v, w, h } and their reveals.
export function wall(f, m, u0, u1, v0, v1, holes, c, o = {}) {
  // Openings above one another: split the wall at a height that crosses none of them.
  if (holes.some((h, i) => holes.some((k, j) => j > i && h.u < k.u + k.w - .001 && k.u < h.u + h.w - .001))) {
    const cut = holes.map(h => h.v + h.h).sort((a, b) => a - b).find(v => v < v1 - .001 && holes.some(h => h.v >= v - .001) && holes.every(h => h.v >= v - .001 || h.v + h.h <= v + .001));
    if (cut !== undefined) { wall(f, m, u0, u1, v0, cut, holes.filter(h => h.v < cut - .001), c, o); wall(f, m, u0, u1, cut, v1, holes.filter(h => h.v >= cut - .001), c, o); return; }
  }
  let at = u0; const D = o.depth ?? .22, mr = o.reveal || 'trim', cr = o.rc || c;
  for (const h of [...holes].sort((a, b) => a.u - b.u)) {
    if (h.u > at + .001) f.rect(m, at, v0, h.u, v1, 0, c); if (h.v > v0 + .001) f.rect(m, h.u, v0, h.u + h.w, h.v, 0, c);
    const a = h.u, b = h.u + h.w, s = h.v, t = h.v + h.h, B = f.B, p = (u, v, w) => f.p(u, v, w), rise = h.arch ? Math.min(h.w / 2, h.arch) : 0, spring = t - rise;
    B.quad(mr, p(a, s, 0), p(a, s, -D), p(a, spring, -D), p(a, spring, 0), 0, s, D, spring, cr, f.t); B.quad(mr, p(b, s, -D), p(b, s, 0), p(b, spring, 0), p(b, spring, -D), 0, s, D, spring, cr, f.t.map(x => -x)); if (s > .05) B.quad(mr, p(a, s, 0), p(b, s, 0), p(b, s, -D), p(a, s, -D), a, 0, b, D, cr);
    if (!rise) B.quad(mr, p(a, t, -D), p(b, t, -D), p(b, t, 0), p(a, t, 0), a, 0, b, D, cr);
    else { const N = 10, q = k => { const x = Math.PI * (1 - k / N); return [(a + b) / 2 + Math.cos(x) * h.w / 2, spring + Math.sin(x) * rise]; }; for (let k = 0; k < N; k++) { const [x0, y0] = q(k), [x1, y1] = q(k + 1); B.quad(mr, p(x0, y0, -D), p(x1, y1, -D), p(x1, y1, 0), p(x0, y0, 0), x0, 0, x1, D, cr); B.poly(m, [p(x0, y0, 0), p(x1, y1, 0), p(x1, t, 0), p(x0, t, 0)], [[x0, y0], [x1, y1], [x1, t], [x0, t]], c, f.n); } }
    if (t < v1 - .001) f.rect(m, a, t, b, v1, 0, c); at = b;
  }
  if (at < u1 - .001) f.rect(m, at, v0, u1, v1, 0, c);
}
// Stand-in for a leaf of a window seen from afar: u runs from 1 to 2 across the leaf and v counts panes from 1; the whole steps of 4 and 16 carry the frame's thickness (hundredths) and the number of panes.
const casement = (f, x0, x1, v0, v1, w, t, end, rows, c, seed) => { const o = f.B.uv, U = 1 + 4 * Math.min(45, Math.round(t / (x1 - x0) * 100)) - o[0], V = 1 + 16 * (rows + 10 * Math.min(45, Math.round(end * rows / (v1 - v0) * 100))) - o[1]; f.B.quad('casement', f.p(x0, v0, w), f.p(x1, v0, w), f.p(x1, v1, w), f.p(x0, v1, w), U, V, U + 1, V + rows, [c[0], c[1], c[2], seed], f.n); };
// Frame, bars and panes set back in an opening.
export function sash(f, h, c, R, o = {}) {
  const w = -(o.back ?? .15), t = o.bar ?? .06, a = h.u, b = h.u + h.w, s = h.v + (o.base || 0), e = h.v + h.h, m = o.m || 'paint', solid = o.solid || 0, leaves = o.leaves ?? (h.w > .75 ? 2 : 1), rows = o.rows ?? (h.h > 1.9 ? 4 : 3);
  f.box(m, a, s, w - .02, a + t, e, w + .05, c); f.box(m, b - t, s, w - .02, b, e, w + .05, c); f.box(m, a + t, e - t, w - .02, b - t, e, w + .05, c); f.box(m, a + t, s, w - .02, b - t, s + t, w + .05, c); const L = (b - a - 2 * t) / leaves;
  if (solid) f.box(m, a + t, s + t, w - .02, b - t, s + solid, w + .015, c);
  for (let i = 0; i < leaves; i++) { const x = a + t + L * i, y = s + (solid || t), seed = R(); casement(f, a + (b - a) * i / leaves, a + (b - a) * (i + 1) / leaves, solid ? y : s, e, w + .056, t * (leaves > 1 ? .8 : 1), t, o.plain ? 1 : rows, c, seed); f.B.quad('glass', f.p(x, y, w), f.p(x + L, y, w), f.p(x + L, e - t, w), f.p(x, e - t, w), 0, 0, L, e - t - y, [1, 1, 1, seed], f.n); if (i) f.box(m, x - t * .55, y, w - .02, x + t * .55, e - t, w + .05, c); if (!o.plain) { for (let r = 1; r < rows; r++) { const v = y + (e - t - y) * r / rows; f.box(m, x, v - .014, w, x + L, v + .014, w + .024, c, 'blr'); } } }
}
// Granite surround standing slightly out of the wall.
export function surround(f, h, c, k = .17, out = .045, sill = true) {
  const a = h.u, b = h.u + h.w, s = h.v, t = h.v + h.h; f.box('trim', a - k, s, -.02, a, t, out, c, 'btd'); f.box('trim', b, s, -.02, b + k, t, out, c, 'btd'); f.box('trim', a - k, t, -.02, b + k, t + k * 1.25, out, c); if (sill) f.box('trim', a - k * 1.2, s - .13, -.02, b + k * 1.2, s, out + .09, c);
}
export function railing(f, u0, u1, v, w0, w1, h = 1, c = C.iron, gap = .115) {
  for (const y of [.06, h]) { f.box('bars', u0, v + y - .018, w1 - .018, u1, v + y + .018, w1 + .018, c, ''); for (const u of [u0, u1]) f.box('bars', u - .018, v + y - .018, w0, u + .018, v + y + .018, w1, c, 'f'); }
  const n = Math.max(2, Math.round((u1 - u0) / gap)); for (let i = 0; i <= n; i++) { const u = u0 + (u1 - u0) * i / n, r = i % 9 ? .008 : .016; f.box('bars', u - r, v, w1 - r, u + r, v + h, w1 + r, c, 'td'); } const k = Math.max(1, Math.round((w1 - w0) / gap)); for (const u of [u0, u1]) for (let i = 1; i < k; i++) { const w = w0 + (w1 - w0) * i / k; f.box('bars', u - .008, v, w - .008, u + .008, v + h, w + .008, c, 'td'); }
  const p = [c[0], c[1], c[2], h / 2], far = (a, b, k) => f.B.quad('grille', a, b, [b[0], b[1] + h + .02, b[2]], [a[0], a[1] + h + .02, a[2]], 0, -h, k, .02, p); far(f.p(u0, v, w1), f.p(u1, v, w1), n); if (w1 - w0 > .05) for (const u of [u0, u1]) far(f.p(u, v, w0), f.p(u, v, w1), k);
}
export function balcony(f, u0, u1, v, c, deep = .62) { f.mould('trim', [[deep - .16, -.2], [deep - .05, -.13], [deep, -.1], [deep, 0], [0, 0]], u0, u1, v, c); f.B.quad('trim', f.p(u0, v - .2, 0), f.p(u1, v - .2, 0), f.p(u1, v - .2, deep - .16), f.p(u0, v - .2, deep - .16), u0, 0, u1, deep, c); railing(f, u0 + .05, u1 - .05, v, .02, deep - .07); for (let u = u0 + .25; u < u1; u += Math.max(.9, (u1 - u0 - .5) / Math.max(1, Math.round((u1 - u0) / 1.5)))) f.box('trim', u - .09, v - .5, 0, u + .09, v - .18, .34, c); }
// White glazed gallery standing out from the wall.
export function gallery(f, u0, u1, v0, v1, c, R, deep = .72) {
  const B = f.B, n = Math.max(2, Math.round((u1 - u0) / .68)), s = (u1 - u0) / n, low = .82, T = .045; f.box('paint', u0, v0 - .16, 0, u1, v0, deep + .04, c); f.box('paint', u0 - .05, v1 - .12, 0, u1 + .05, v1, deep + .1, c); f.box('paint', u0, v0, 0, u1, v0 + low, deep - .03, c, 'btd');
  const face = (g, a, b, k) => { const w = (b - a) / k; for (let i = 0; i <= k; i++) g.box('paint', a + i * w - T, v0, -.05, a + i * w + T, v1 - .1, .025, c); for (const v of [v0 + .03, v0 + low - .05, v0 + low, v1 - .16]) g.box('paint', a, v, -.05, b, v + .055, .02, c, 'blr'); for (let i = 0; i < k; i++) { const seed = R(); casement(g, a + i * w, a + (i + 1) * w, v0 + low, v1 - .1, .03, T, .055, 4, c, seed); B.quad('glass', g.p(a + i * w, v0 + low, -.03), g.p(a + (i + 1) * w, v0 + low, -.03), g.p(a + (i + 1) * w, v1 - .12, -.03), g.p(a + i * w, v1 - .12, -.03), 0, 0, w, v1 - v0 - low, [1, 1, 1, seed], g.n); const H = v1 - .12 - v0 - low; for (let r = 1; r < 4; r++) g.box('paint', a + i * w, v0 + low + H * r / 4 - .012, -.03, a + (i + 1) * w, v0 + low + H * r / 4 + .012, .005, c, 'blr'); g.box('paint', a + i * w + .12, v0 + .16, -.03, a + (i + 1) * w - .12, v0 + low - .13, -.012, c); } };
  face(f.shift(0, 0, deep), u0, u1, n); const l = f.shift(u0, 0, 0), r = f.shift(u1, 0, deep), a = new Frame(B, l.o, f.n, f.t.map(x => -x)), b = new Frame(B, r.o, f.n.map(x => -x), f.t); face(a, 0, deep, 1); face(b, 0, deep, 1);
}
export function door(f, h, c, R, o = {}) {
  const w = -.17, a = h.u, b = h.u + h.w, s = h.v, e = h.v + h.h - (h.arch ? h.arch * .0 : 0), light = h.h > 2.35 ? .42 : 0, top = e - light, m = h.w > 1.15 ? 2 : 1, L = (b - a) / m; f.box('wood', a, s, w - .04, b, top, w, c, 'b');
  for (let i = 0; i < m; i++) { const x = a + L * i; for (const [p, q] of [[.12, .34], [.38, .62], [.66, .94]]) { f.box('wood', x + L * .14, s + (top - s) * p, w, x + L * .86, s + (top - s) * q, w + .025, c); f.box('wood', x + L * .24, s + (top - s) * p + .07, w + .02, x + L * .76, s + (top - s) * q - .07, w + .045, c); } if (i) f.box('wood', x - .025, s, w, x + .025, top, w + .05, c); } f.box('metal', a + L * (m > 1 ? .9 : .84), s + 1.02, w, a + L * (m > 1 ? .95 : .9), s + 1.12, w + .09, tone(lin('#b08d4a'), 1));
  if (light) { f.B.quad('glass', f.p(a, top, w), f.p(b, top, w), f.p(b, e, w), f.p(a, e, w), 0, 0, b - a, light, [1, 1, 1, R()], f.n); f.box('wood', a, top - .04, w, b, top + .04, w + .05, c); }
}
export function shop(f, h, c, R) {
  const w = -.12, a = h.u, b = h.u + h.w, s = h.v, e = h.v + h.h, stall = .45, split = h.w > 2.1, d = split ? a + h.w * .62 : a; f.box('paint', a, e - .1, w - .03, b, e, w + .06, c); f.box('paint', a, s, w - .03, a + .08, e, w + .06, c); f.box('paint', b - .08, s, w - .03, b, e, w + .06, c);
  if (split) { f.box('paint', a, s, w - .03, d, s + stall, w + .03, c); f.box('paint', d - .05, s, w - .03, d + .05, e, w + .06, c); } const g = (u0, u1, v0) => f.B.quad('display', f.p(u0, v0, w), f.p(u1, v0, w), f.p(u1, e - .1, w), f.p(u0, e - .1, w), 0, 0, u1 - u0, e - v0, [1, 1, 1, R()], f.n);
  if (split) g(a + .08, d - .05, s + stall); g(d + .05, b - .08, s + .1); f.box('paint', d + .05, s, w - .03, b - .08, s + .22, w + .03, c); f.box('paint', d, s + 2.15 < e ? s + 2.12 : e - .12, w, b, s + 2.15 < e ? s + 2.2 : e - .05, w + .05, c); f.box('metal', d + .16, s + .9, w, d + .19, s + 1.3, w + .08, tone(C.steel, 1));
}
const EAVE = [[.02, -.34], [.1, -.3], [.12, -.2], [.24, -.12], [.26, -.02], [0, -.02]];
// Roof over an outline, from its straight skeleton; `out` is the overhang of each edge.
export function roof(B, ring, sk, y, slope, out, c, mat = 'roof') {
  const V = i => [sk.v[i * 3], y + sk.v[i * 3 + 2] * slope, sk.v[i * 3 + 1]], n = ring.length;
  for (const f of sk.p) { let p = f.map(V), ar = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; ar += a[0] * b[2] - b[0] * a[2]; } if (ar > 0) p.reverse(); let e = 0, low = 1e9; for (let i = 0; i < p.length; i++) { const s = p[i][1] + p[(i + 1) % p.length][1]; if (s < low - 1e-6) { low = s; e = i; } } const a = p[e], b = p[(e + 1) % p.length], L = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1, d = [(b[0] - a[0]) / L, (b[2] - a[2]) / L], k = Math.hypot(1, slope); B.poly(mat, p, p.map(q => [(q[0] - a[0]) * d[0] + (q[2] - a[2]) * d[1], Math.abs((q[0] - a[0]) * -d[1] + (q[2] - a[2]) * d[0]) * k]), c, (() => { const N = [d[1] * slope, 1, -d[0] * slope], l = Math.hypot(...N), m = p.find(q => q[1] > a[1] + .01); if (!m) return [0, 1, 0]; const s = (m[0] - a[0]) * N[0] + (m[1] - a[1]) * N[1] + (m[2] - a[2]) * N[2]; return Math.abs(s) > .15 ? [-N[0] / l, N[1] / l, -N[2] / l] : [N[0] / l, N[1] / l, N[2] / l]; })()); }
  // Overhang: every corner moves to the crossing of its two shifted edges.
  const E = ring.map((p, i) => { const q = ring[(i + 1) % n], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return { n: [(q[1] - p[1]) / l, -(q[0] - p[0]) / l], o: out[i] }; }), corner = ring.map((p, i) => { const a = E[(i + n - 1) % n], b = E[i], D = a.n[0] * b.n[1] - a.n[1] * b.n[0]; if (Math.abs(D) < .2) return [p[0] + b.n[0] * Math.max(a.o, b.o), p[1] + b.n[1] * Math.max(a.o, b.o)]; return [p[0] + (a.o * b.n[1] - b.o * a.n[1]) / D, p[1] + (a.n[0] * b.o - b.n[0] * a.o) / D]; });
  for (let i = 0; i < n; i++) { const j = (i + 1) % n, o = E[i].o; if (o < .1) continue; const a = ring[i], b = ring[j], p = corner[i], q = corner[j], d = o * slope, L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = o * Math.hypot(1, slope), P = [p[0], y - d, p[1]], Q = [q[0], y - d, q[1]]; B.quad(mat, Q, P, [a[0], y, a[1]], [b[0], y, b[1]], L, -k, 0, 0, c); B.quad('wood', P, Q, [b[0], y - .05 - d * .6, b[1]], [a[0], y - .05 - d * .6, a[1]], 0, 0, L, o, tone(lin('#7a6a55'), 1)); B.quad('roof', P, Q, [Q[0], Q[1] + .07, Q[2]], [P[0], P[1] + .07, P[2]], 0, 0, L, .08, tone(c, .8)); }
}
export function pairs(flat) { const o = []; for (let i = 0; i < flat.length; i += 2) o.push([flat[i], flat[i + 1]]); return o; }
// True inside a paved square: a house front on a square has doors and shops like one on a street.
const inside = (r, x, z) => { let c = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if ((r[i + 1] > z) !== (r[j + 1] > z) && x < (r[j] - r[i]) * (z - r[i + 1]) / (r[j + 1] - r[i + 1]) + r[i]) c = !c; return c; };
function paved(W, x, z) { W.squares ||= W.areas.filter(a => a.k === 'square').map(a => { const r = a.r[0], X = r.filter((_, i) => i % 2 === 0), Z = r.filter((_, i) => i % 2); return { r: a.r, b: [Math.min(...X), Math.max(...X), Math.min(...Z), Math.max(...Z)] }; }); return W.squares.some(({ r, b }) => x > b[0] && x < b[1] && z > b[2] && z < b[3] && inside(r[0], x, z) && !r.slice(1).some(h => inside(h, x, z))); }
// The free sides of a building: { ax, az, bx, bz, len, open, street }, seen from outside left to right.
export function sides(b, W) {
  const out = []; b.r.forEach((flat, ri) => { const r = pairs(flat); for (let i = 0; i < r.length; i++) { const a = r[(i + 1) % r.length], q = r[i], L = Math.hypot(q[0] - a[0], q[1] - a[1]); if (L < .05) continue; const nx = -(q[1] - a[1]) / L, nz = (q[0] - a[0]) / L; let hit = 0; const N = Math.max(3, Math.min(9, L / 1.5 | 0)); for (let k = 0; k < N; k++) { const t = (k + .5) / N; if (W.blocked(a[0] + (q[0] - a[0]) * t + nx * .75, a[1] + (q[1] - a[1]) * t + nz * .75)) hit++; } const mx = (a[0] + q[0]) / 2 + nx, mz = (a[1] + q[1]) / 2 + nz; out.push({ i, ring: ri, ax: a[0], az: a[1], bx: q[0], bz: q[1], len: L, open: ri === 0 ? hit / N < .5 : L > 4, street: ri === 0 && hit / N < .5 ? Math.min(W.way(mx, mz), paved(W, mx + nx, mz + nz) ? 3 : 99) : 99 }); } }); return out;
}
const GREY = ['#8f8878', '#867d6a', '#958b76', '#7f7868'].map(c => lin(c)), PURE = ['#dcdbd4', '#d3d2ca', '#e2e0d8'].map(c => lin(c));
// Outside the historic area of the 1997 plan (upper Rúa da Angustia, Rúa do Home Santo) the houses are plastered buildings of the 20th century.
const historic = b => { const [x, z] = b.r[0]; return x < 1000 && !(x > 842 && z < -158 || x > 780 && z < -215); };
const MATERIAL = (b, R) => { const west = historic(b), grey = tone(pick(R, b.look ? GREY : C.granite), .92 + R() * .22), stone = b.look?.m[0] === 's' && b.look.m[1] ? lin(b.look.m.slice(1)) : grey, seed = R(); if (b.look?.m[0] === '#') return { m: 'plaster', base: R() < .5 ? 'fine' : 'plaster', c: tone(lin(b.look.m), 1, seed), g: tone(pick(R, C.granite), .85, seed), s: tone(pick(R, C.white), .9, seed), plain: 1 }; if (b.look?.m[0] === 'x') { const c = tone(lin(b.look.m.slice(1) || '#8b8f96'), 1, seed); return { m: 'rubble', base: 'rubble', c, g: c, s: b.look.m[1] ? grey : stone }; } if (b.look?.m.startsWith('p#')) return { m: 'plaster', base: 'plaster', c: tone(lin(b.look.m.slice(1)), 1, seed), g: b.look.even ? tone(lin(b.look.m.slice(1)), 1, seed) : stone, s: stone }; if (b.look) return b.look.m[0] === 's' ? { m: 'ashlar', base: 'ashlar', c: stone, g: stone, s: tone(stone, 1.06) } : { m: 'plaster', base: 'ashlar', c: tone(pick(R, PURE), 1, seed), g: stone, s: stone }; if (b.k === 'church') return { m: 'ashlar', base: 'ashlar', c: stone, g: stone, s: stone }; if (b.k === 'old' || west && (b.tall ?? b.h) < 15) { const all = R() < .46; return all ? { m: 'ashlar', base: 'ashlar', c: stone, g: stone, s: tone(stone, 1.06) } : { m: 'plaster', base: 'ashlar', c: tone(pick(R, R() < .84 ? C.white : C.warm), 1, seed), g: stone, s: stone }; } if (b.k === 'block' || b.k === 'big') return { m: 'plaster', base: R() < .5 ? 'fine' : 'plaster', c: tone(pick(R, C.block), 1, seed), g: tone(pick(R, R() < .5 ? C.granite : C.block), .85, seed), s: tone(pick(R, C.white), .9, seed), plain: 1 }; const st = R() < (!west && b.r[0][0] < 1000 ? 0 : .3); return { m: st ? 'ashlar' : 'plaster', base: st || R() < .4 ? 'ashlar' : 'plaster', c: st ? stone : tone(pick(R, R() < .7 ? C.white : C.warm), 1, seed), g: stone, s: stone }; };
export function farHouse(B, b, W) { // walls with painted windows, for distances where openings are a few pixels
  if (b.k === 'shelter') return shelter(B, b, W); if (b.k === 'horreo') return horreo(B, b, W, false);
  fit(b, W);
  const R = random(b.id), M = MATERIAL(b, R), c = b.k === 'shed' ? tone(C.white[2], .75) : [...M.c.slice(0, 3), 0]; B.uv = [R() * 40 | 0, 0]; b.sides ||= sides(b, W); const y = b.y - 1.2, h = b.y + b.h;
  for (const s of b.sides) { const f = Frame.wall(B, s.ax, s.az, s.bx, s.bz, y); f.B.quad('far', f.p(0, 0), f.p(s.len, 0), f.p(s.len, h - y), f.p(0, h - y), 0, -1.2, s.len, h - b.y, [c[0], c[1], c[2], s.open && s.len > 2.2 && b.k !== 'shed' && b.k !== 'church' ? 1 : 0], f.n); }
  top(B, b, R, h, () => 0);
}
function top(B, b, R, h, over) {
  const c = tone(pick(R, C.roof), .9 + R() * .2, R()), ring = pairs(b.r[0]); if (b.roof) { roof(B, ring, b.roof, h, b.k === 'block' ? .36 : .44, ring.map((_, i) => b.flush?.(i) ? 0 : over(i)), c); return; }
  let tri; try { tri = THREE.ShapeUtils.triangulateShape(ring.map(p => new THREE.Vector2(...p)), b.r.slice(1).map(r => pairs(r).map(p => new THREE.Vector2(...p)))); } catch { return; } const P = b.r.flatMap(pairs), flat = tone(lin('#8b867c'), 1, 0); for (const t of tri) { const q = t.map(i => [P[i][0], h - (over(-1) ? .5 : 0), P[i][1]]), a = (q[1][0] - q[0][0]) * (q[2][2] - q[0][2]) - (q[2][0] - q[0][0]) * (q[1][2] - q[0][2]); if (a > 0) q.reverse(); B.poly(b.k === 'shed' || b.k === 'horreo' ? 'roof' : 'plaster', q, q.map(p => [p[0] * .7, p[2] * .7]), b.k === 'shed' ? c : flat, [0, 1, 0]); }
}
// Houses with a recorded front are no higher above the street than their storeys need.
function fit(b, W) { if (!b.look || b.look.m[0] === '#' || b.fit) return; b.fit = 1; b.sides ||= sides(b, W); const s = b.sides.filter(s => s.open).sort((p, q) => p.street - q.street)[0]; if (s) { const y = Math.max(W.ground(s.ax, s.az), W.ground(s.bx, s.bz)) - b.y, n = b.look.up.length; b.h = b.eave ? Math.max(y + 2.6 + n * 2.4, Math.min(b.eave, y + 4.6 + n * 3.7)) : Math.max(y + 3 + n * 2.65, Math.min(b.h, y + 3.9 + n * 3.15)); } }
// Chimneys and skylights where the city's map has them. The roof rises with the distance to the nearest edge of the outline.
function roofline(B, b, W, H, M) {
  const slope = b.k === 'block' ? .36 : .44, R = random(b.id * 7), rise = (x, z) => { let m = [1e9]; for (const flat of b.r) for (let i = 0; i < flat.length; i += 2) { const j = (i + flat.length - 2) % flat.length, ax = flat[j], az = flat[j + 1], dx = flat[i] - ax, dz = flat[i + 1] - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))), nx = x - ax - dx * t, nz = z - az - dz * t, d = Math.hypot(nx, nz); if (d < m[0]) m = [d, nx / (d || 1), nz / (d || 1)]; } return m; };
  for (const [x, z, dy, l, w, a] of W.city.chimney[b.id] || []) {
    const h = rise(x, z)[0] * slope, top = Math.max(h + .8, Math.min(dy, h + 2.4)), n = Math.max(1, Math.min(4, Math.round(l / .55))), f = new Frame(B, [x, H, z], [Math.cos(a), 0, Math.sin(a)], [-Math.sin(a), 0, Math.cos(a)]), p = M.m === 'plaster' && R() < .5, U = Math.max(.2, l / 2), V = Math.max(.18, w / 2);
    f.box(p ? 'plaster' : 'ashlar', -U, Math.max(-.2, h - 1), -V, U, top, V, p ? M.c : M.g, 'b'); f.box('trim', -U - .07, top, -V - .07, U + .07, top + .1, V + .07, M.s, '');
    for (let i = 0; i < n; i++) f.lathe('roof', [[.12, 0], [.11, .32], [.14, .33], [.14, .39], [0, .39]], (i - (n - 1) / 2) * 2 * U / n, top + .1, 0, 8, tone(C.roof[0], .9));
  }
  for (const [x, z, , l, w] of W.city.skylight[b.id] || []) {
    const [d, nx, nz] = rise(x, z), U = Math.min(l, 2.4) / 2, V = Math.min(w, 1.6) / 2; if (d < V + .1) continue;
    const q = (u, v, e) => [x - nz * u + nx * v, H + (d + v) * slope + e, z + nx * u + nz * v], pane = (m, g, e, c) => { const P = [q(-U - g, -V - g, e), q(U + g, -V - g, e), q(U + g, V + g, e), q(-U - g, V + g, e)], up = (P[1][0] - P[0][0]) * (P[2][2] - P[0][2]) - (P[2][0] - P[0][0]) * (P[1][2] - P[0][2]) < 0; B.poly(m, up ? P : P.reverse(), [[0, 0], [2 * U, 0], [2 * U, 2 * V], [0, 2 * V]], c); };
    pane('metal', .07, .09, tone(C.steel, .6)); pane('glass', 0, .105, [1, 1, 1, .1]);
  }
}
// The street front that stands on arches: the one nearest to a street with arcades.
const ARCADES = /^R\u00faa (do Vilar|Nova|do Franco)$/;
const RAINA = new Set([193319765, 1234133317]), QUEEN = /^R\u00faa da Ra\u00ed\u00f1a$/; // two houses on the arches of Raíña
const BETWEEN = new Set([193321776, 193321796, 193321787]), VILAR = /^R\u00faa do Vilar$/; // houses that reach from Vilar to Franco, with their arches on Vilar
function arcaded(open, W, id) {
  const street = RAINA.has(id) ? QUEEN : BETWEEN.has(id) ? VILAR : ARCADES;
  let best = null, m = 9; for (const s of open) { if (s.len < 3) continue; const x = (s.ax + s.bx) / 2, z = (s.az + s.bz) / 2; for (const r of W.roads) if (street.test(r.n || '')) for (let i = 2; i < r.p.length; i += 2) { const ax = r.p[i - 2], az = r.p[i - 1], dx = r.p[i] - ax, dz = r.p[i + 1] - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))), d = Math.hypot(ax + dx * t - x, az + dz * t - z); if (d < m) { m = d; best = s; } } } return best;
}
// Makes the arcades walkable: removes the strip behind the arches from the obstacles, puts the piers back, and gives the strip its floor level.
// `b.cut` lists the stretches of side wall that the passage goes through, so that it runs from house to house.
const DEEP = 2.7, PIER = .31, RISE = 4.1, bays = (L, look) => look?.bays || Math.max(1, Math.round(L / 3.1)), same = (x, z, u, v) => Math.hypot(x - u, z - v) < .06;
export function openArcades(W) {
  const L = W.buildings.filter(b => b.look?.arcade), level = new Map(), key = (x, z) => Math.floor(x * 2) + ',' + Math.floor(z * 2), piers = [];
  // Whether a side is free is read from the obstacles, so every neighbour has to be asked before they change
  for (const b of W.buildings) if (!b.sides && L.some(a => Math.hypot(a.r[0][0] - b.r[0][0], a.r[0][1] - b.r[0][1]) < 60)) b.sides = sides(b, W);
  for (const b of L) {
    const s = b.arch = arcaded(b.sides.filter(s => s.open), W, b.id); if (!s) continue; const y = Math.max(W.ground(s.ax, s.az), W.ground(s.bx, s.bz)), tx = (s.bx - s.ax) / s.len, tz = (s.bz - s.az) / s.len, at = (u, w) => [s.ax + tx * u + tz * w, s.az + tz * u - tx * w];
    b.cut = new Map(); b.ends = [1, 1];
    for (const e of [0, 1]) { let x = e ? s.bx : s.ax, z = e ? s.bz : s.az, left = DEEP; for (let k = 0; k < 4 && left > .05; k++) { const n = b.sides.find(q => q !== s && !q.open && (e ? same(q.ax, q.az, x, z) : same(q.bx, q.bz, x, z))); if (!n) break; b.ends[e] = 0; const d = Math.min(left, n.len); b.cut.set(n, [e ? 0 : n.len - d, e ? d : n.len, y + RISE]); left -= d; x = e ? n.bx : n.ax; z = e ? n.bz : n.az; } }
    for (let u = b.ends[0] ? .3 : 0; u <= s.len - (b.ends[1] ? .3 : 0); u += .2) for (let w = 0; w <= DEEP - .2; w += .2) { const [x, z] = at(u, w), c = W.cell(x, z); if (c >= 0) { W.solid[c] = 0; level.set(key(x, z), y + .015); } }
    const n = bays(s.len, b.look); for (let i = 0; i <= n; i++) for (const du of [-.2, 0, .2]) for (const w of [.1, .4]) piers.push(at(Math.min(s.len, Math.max(0, s.len * i / n + du)), w));
  }
  for (const [x, z] of piers) { const c = W.cell(x, z); if (c >= 0) W.solid[c] = 1; }
  W.floors.push((x, z) => level.get(key(x, z)) ?? null);
}
// Ground floor open to the street through round arches on square piers, with the shops 2.7 m behind under a timber ceiling.
function arcade(f, L, G, M, R, dark, wood, ends = [1, 1], look) {
  const n = bays(L, look), s = L / n, w = s - PIER * 2, r = Math.min(w / 2, 1.45), D = DEEP, deep = M.g.map((x, i) => i < 3 ? x * .75 : x), hs = Array.from({ length: n }, (_, i) => ({ u: s * i + .31, v: 0, w, h: Math.min(G - .32, 2.15 + r), arch: Math.min(r, w / 2) }));
  wall(f, 'ashlar', 0, L, 0, G, hs, M.g, { depth: .62 }); for (let i = 0; i <= n; i++) { const u = s * i, a = Math.max(0, u - .36), b = Math.min(L, u + .36), v = hs[0].h - hs[0].arch; f.box('trim', a, v - .16, -.02, b, v, .06, M.g); f.box('trim', a, 0, 0, b, .3, .06, M.g); }
  const q = f.shift(0, 0, -D), B = f.B; const back = hs.map((h, i) => { const m = h.u + w / 2, k = Math.min(w - .5, 2.1); return i % 2 || n === 1 ? { u: m - k / 2, v: .04, w: k, h: 2.65, shop: 1 } : { u: m - .6, v: .04, w: 1.2, h: 2.55 }; }); wall(q, 'ashlar', 0, L, -.4, G, back, deep); B.quad('wood', f.p(0, G - .12, -D), f.p(L, G - .12, -D), f.p(L, G - .12, -.6), f.p(0, G - .12, -.6), 0, 0, L, D, wood); for (let u = .3; u < L; u += .8) f.box('wood', u, G - .3, -D, u + .14, G - .12, -.6, wood, ''); B.quad('slabs', f.p(0, .015, 0), f.p(L, .015, 0), f.p(L, .015, -D), f.p(0, .015, -D), 0, 0, L, D, [deep[0], deep[1], deep[2], 0]);
  for (const u of [0, L]) { const P = [f.p(u, -.7, 0), f.p(u, -.7, -D), f.p(u, .015, -D), f.p(u, .015, 0)]; B.quad('slabs', ...P, 0, 0, D, .7, deep); B.quad('slabs', ...P.reverse(), 0, 0, D, .7, deep); } // steps between houses
  for (const [u, e] of [[0, 1], [L, -1]]) if (ends[e > 0 ? 0 : 1]) { const P = [f.p(u, 0, e > 0 ? 0 : -D), f.p(u, 0, e > 0 ? -D : 0), f.p(u, G, e > 0 ? -D : 0), f.p(u, G, e > 0 ? 0 : -D)]; B.quad('ashlar', ...P, 0, 0, D, G, deep); B.quad('ashlar', ...P.reverse(), 0, 0, D, G, deep); }
  for (const h of back) { if (h.shop) shop(q, h, R() < .5 ? dark : wood, R); else door(q, h, wood, R); surround(q, h, M.s, .18, .05, false); }
}
export function house(B, b, W) {
  if (b.k === 'shelter') return shelter(B, b, W); if (b.k === 'horreo') return horreo(B, b, W);
  fit(b, W);
  const R = random(b.id), M = MATERIAL(b, R); B.uv = [R() * 40 | 0, 0]; b.sides ||= sides(b, W); const H = b.y + b.h, look = b.look, frame = look ? { w: lin('#dedcd4'), g: lin('#28472f'), k: lin('#2b3336') }[look.f] : pick(R, C.frame), wood = tone(pick(R, C.wood), 1), dark = tone(pick(R, C.dark), .8), modern = M.plain, old = b.k === 'old' || !!look && !modern || !modern && historic(b), church = b.k === 'church';
  const open = b.sides.filter(s => s.open), front = b.arch || open.reduce((a, s) => s.street < 13 && s.len > 2.4 && (!a || s.street - s.len * .2 < a.street - a.len * .2) ? s : a, null), upper = modern ? 2.95 : 2.85, ground = modern ? 3.7 : b.arch ? RISE : b.h < 5 ? 2.7 : old ? 3.35 : 2.9, rise = front ? H - Math.max(W.ground(front.ax, front.az), W.ground(front.bx, front.bz)) : b.h, floors = look ? look.up.length + 1 : church || b.k === 'shed' ? 1 : Math.max(1, Math.round((rise - ground) / upper) + 1), each = floors > 1 ? (rise - ground - .12) / (floors - 1) : 0, topGallery = old && floors > 1 && R() < .36, allGallery = topGallery && floors > 2 && R() < .3, balc = R() < (modern ? .6 : .55), galleryLow = floors - (allGallery ? floors - 1 : 1);
  for (const s of b.sides) {
    if (b.skip?.(s)) continue;
    const y = Math.min(W.ground(s.ax, s.az), W.ground(s.bx, s.bz)), hi = Math.max(W.ground(s.ax, s.az), W.ground(s.bx, s.bz)), f = Frame.wall(B, s.ax, s.az, s.bx, s.bz, hi), L = s.len, top = H - hi, down = y - hi - .5, isFront = s === front, active = s.open && L > 1.7 && b.k !== 'shed';
    if (down < 0 && !b.cut?.has(s)) f.rect(M.base, 0, down, L, 0, 0, M.g);
    const cut = b.cut?.get(s); if (cut) { const c = tone(M.c, .8, .3), v = Math.min(top, cut[2] - hi); f.rect('plaster', 0, v, L, top, 0, c); if (cut[0] > .02) f.rect('plaster', 0, 0, cut[0], v, 0, c); if (cut[1] < L - .02) f.rect('plaster', cut[1], 0, L, v, 0, c); continue; }
    if (!active || top < 2.3) { f.rect(s.open ? M.m : 'plaster', 0, 0, L, top, 0, s.open ? M.c : tone(M.c, .8, .3)); continue; }
    if (church) { const n = Math.floor(L / 6.5), hs = []; if (top > 6) for (let i = 0; i < n; i++) hs.push({ u: L * (i + .5) / n - .55, v: top * .48, w: 1.1, h: Math.min(3, top * .32), arch: .55 }); if (isFront) { const d = { u: L / 2 - 1, v: 0, w: 2, h: Math.min(3.6, top * .5), arch: 1 }; for (let i = hs.length - 1; i >= 0; i--) if (Math.abs(hs[i].u + .55 - L / 2) < 1.8 && hs[i].v < d.h + .4) hs.splice(i, 1); wall(f, M.m, 0, L, 0, top * .47, [d], M.c); door(f, d, wood, R); wall(f, M.m, 0, L, top * .47, top, hs, M.c); } else wall(f, M.m, 0, L, 0, top, hs, M.c); for (const h of hs) { sash(f, h, tone(C.iron, 2), R, { m: 'iron', bar: .03, back: .2, leaves: 3, rows: 6 }); surround(f, h, M.s, .2, .05); } f.mould('trim', EAVE, -.02, L + .02, top, M.s); for (const u of [0, L]) f.box('trim', Math.max(0, u - .55), 0, 0, Math.min(L, u + .55), top - .3, .09, M.s); continue; }
    const publicSide = s.street < 9, own = look?.side && !isFront && publicSide && look.side.length !== look.up.length, storeys = own ? look.side.length + 1 : floors, high = own ? Math.max(2.4, (top - 3) / look.side.length || 0) : each; // a side street higher or lower than the front has its own number of storeys
    const g = Math.min(ground - (hi - b.y) * .5, top), G = storeys === 1 ? top : Math.max(2.3, Math.min(ground, top - (storeys - 1) * high)), bay = modern ? 2.9 : look?.plain ? 3.6 : look ? 1.95 : 2.35 + (b.id % 7) * .07, n = isFront && look?.bays || Math.max(1, Math.round((L - .3) / bay)), step = L / n, holes = [], parts = []; 
    // ---- ground floor
    if (isFront && b.arch) arcade(f, L, G, M, R, dark, wood, b.ends, look); else {
    for (let i = 0; i < n; i++) { const m = step * (i + .5), r = R(), wide = Math.min(step - .5, 2.5); let kind = !publicSide ? (r < .55 ? 'w' : '') : modern ? (r < .72 ? 's' : 'g') : r < (historic(b) ? .4 : .08) ? 's' : r < .62 ? 'd' : 'w'; if (isFront && i === n >> 1 && kind !== 'd') kind = 'd'; if (look?.plain) kind = isFront && i === n >> 1 ? 'd' : 'w'; else if (look && !modern && publicSide) kind = look.home ? (n === 1 || (i + b.id) % 2 ? 'd' : 'w') : (i + b.id) % 2 && wide >= 1.1 ? 's' : 'd'; if (kind === 's' && wide < 1.1) kind = 'd';
      const h = kind === 's' ? { u: m - wide / 2, v: .04, w: wide, h: Math.min(2.7, G - .5) } : kind === 'g' ? { u: m - wide / 2, v: .04, w: wide, h: Math.min(2.4, G - .5) } : kind === 'd' ? { u: m - .58, v: .06, w: 1.16, h: Math.min(2.55, G - .4) } : kind === 'w' ? { u: m - .48, v: 1.05, w: .96, h: Math.min(1.25, G - 1.4) } : null; if (h && h.h > .5 && h.u > .1 && h.u + h.w < L - .1) { h.kind = kind; holes.push(h); } }
    wall(f, M.base, 0, L, 0, G, holes, M.g, { reveal: M.base === 'plaster' ? 'plaster' : 'trim' });
    for (const h of holes) { if (h.kind === 's') { shop(f, h, modern ? tone(C.steel, .5) : R() < .5 ? dark : wood, R); if (R() < .75) { const sc = tone(pick(R, C.dark), .7); f.box('paint', h.u, h.v + h.h + .06, 0, h.u + h.w, h.v + h.h + .42, .06, sc); } } else if (h.kind === 'd') door(f, h, modern ? tone(C.dark[2], .6) : wood, R); else if (h.kind === 'g') { f.box('paint', h.u, h.v, -.2, h.u + h.w, h.v + h.h, -.14, tone(C.steel, .8)); for (let v = .3; v < h.h; v += .3) f.box('paint', h.u, h.v + v - .012, -.14, h.u + h.w, h.v + v, -.125, tone(C.steel, .5), 'blr'); } else { sash(f, h, frame, R); if (!modern && R() < .5) { for (let u = h.u + .12; u < h.u + h.w; u += .13) f.box('bars', u - .01, h.v, -.06, u + .01, h.v + h.h, -.04, C.iron, 'btd'); f.B.quad('grille', f.p(h.u, h.v, -.04), f.p(h.u + h.w, h.v, -.04), f.p(h.u + h.w, h.v + h.h, -.04), f.p(h.u, h.v + h.h, -.04), -.12 / .13, 0, (h.w - .12) / .13, h.h, [...C.iron.slice(0, 3), 0], f.n); } } if (h.kind !== 's' && h.kind !== 'g' && (!modern || h.kind === 'd')) surround(f, h, M.s, .16, .04, h.kind === 'w'); else if (h.kind === 's' && !modern) surround(f, h, M.s, .2, .04, false); }
    }
    if (storeys > 1) f.mould('trim', modern ? [[.06, -.12], [.06, 0], [0, 0]] : [[.03, -.16], [.08, -.1], [.08, 0], [0, 0]], 0, L, G, M.s, false);
    // Cables under the first floor, and hanging signs of made-up shops
    if (look && !modern && !look.plain && publicSide && storeys > 1) { f.box('iron', 0, G + .1, .09, L, G + .125, .115, C.iron, ''); f.box('iron', 0, G + .17, .08, L, G + .185, .095, C.iron, ''); const sh = holes.filter(h => h.kind === 's'); if (sh.length && R() < .6) { const u = sh[0].u - .2, c = tone(pick(R, [...C.dark, lin('#d8d5c8'), lin('#7d2a22')]), .9); f.box('iron', u - .015, G + .02, 0, u + .015, G + .05, .85, C.iron, ''); f.box('paint', u - .025, G - .5, .18, u + .025, G - .02, .82, c, ''); } }
    // ---- upper storeys
    for (let k = 1; k < storeys; k++) {
      const v = G + (k - 1) * (top - G) / (storeys - 1), v1 = G + k * (top - G) / (storeys - 1), hs = [], fh = v1 - v; const u = look && publicSide ? (!isFront && look.side || look.up)[k - 1] : '', glazed = look ? u === 'g' && L > 2 : topGallery && publicSide && L > 2.6 && k >= galleryLow;
      if (glazed) { f.rect(M.m, 0, v, L, v1, 0, M.c); gallery(f, .22, L - .22, v + .02, v1 - .06, frame, R); continue; }
      const mid = u === 'm', long = look ? /[bBm]/.test(u) : modern ? balc && publicSide : balc && publicSide && (k === 1 || R() < .6);
      for (let i = 0; i < n; i++) { const m = step * (i + .5), tall = /[dr]/.test(u) && u, rail = long && (mid ? i === n >> 1 : modern ? i % 2 === b.id % 2 : true); const w = modern ? Math.min(step - .7, rail ? 1.9 : 1.35) : rail ? 1.02 : .98, h = rail || tall ? { u: m - w / 2, v: v + .04 + (rail ? 0 : .12), w, h: Math.min(2.25, fh - .5), rail, tall } : { u: m - w / 2, v: v + .85, w, h: Math.min(modern ? 1.3 : 1.45, fh - 1.2) }; if (h.u > .12 && h.u + w < L - .12 && h.h > .5) hs.push(h); }
      wall(f, M.m, 0, L, v, v1, hs, M.c, { reveal: modern ? 'plaster' : 'trim', rc: modern ? M.c : M.s });
      for (const h of hs) { sash(f, h, modern && b.id % 3 === 0 ? tone(C.steel, .45) : frame, R, modern ? { plain: 1, solid: 0 } : { solid: h.rail || h.tall ? .55 : 0, back: look ? .09 : .15 }); if (h.tall === 'r') railing(f, h.u - .08, h.u + h.w + .08, h.v, .02, .12, .95); if (!modern) surround(f, h, M.s, .15, .045, !h.rail && !h.tall); else { f.box('trim', h.u - .06, h.v - .07, 0, h.u + h.w + .06, h.v, .07, M.s); if (R() < .45) { const d = h.h * (.2 + R() * .5); f.box('paint', h.u, h.v + h.h - d, -.12, h.u + h.w, h.v + h.h, -.08, frame); } } }
      const rs = hs.filter(h => h.rail); if (modern) for (const h of rs) { const a = Math.max(.15, h.u - .5), e = Math.min(L - .15, h.u + h.w + .5); f.box('plaster', a, v - .14, 0, e, v + .02, 1.05, M.s, 'b'); if (b.id % 3) railing(f, a + .04, e - .04, v + .02, .02, 1, 1.02, tone(C.iron, 2), .13); else { f.box('plaster', a, v, .97, e, v + .95, 1.05, M.c, ''); f.box('plaster', a, v, 0, a + .08, v + .95, .97, M.c, 'bf'); f.box('plaster', e - .08, v, 0, e, v + .95, .97, M.c, 'bf'); } } else if (rs.length) { if (look ? u === 'b' || mid : b.id % 2 || rs.length === 1) for (const h of rs) balcony(f, h.u - .32, h.u + h.w + .32, v + .02, M.s); else balcony(f, rs[0].u - .35, rs.at(-1).u + rs.at(-1).w + .35, v + .02, M.s); }
    }
    if (!modern) { f.mould('trim', EAVE, 0, L, top, M.s, false); if (M.m === 'plaster' && L > 3) for (const u of [0, L - .42]) f.box('trim', u, G, 0, u + .42, top - .3, .035, M.s, 'btd'); } if (publicSide && L > 4) { const u = b.id % 2 ? .12 : L - .2; f.box('iron', u, 0, .03, u + .09, top - .2, .12, tone(modern ? C.steel : lin('#4a4038'), 1), 'btd'); }
  }
  const blind = new Set(b.sides.filter(s => s.ring === 0 && !s.open).map(s => s.i)); top(B, b, random(b.id * 3), H, i => i < 0 ? 1 : blind.has(i) ? 0 : b.k === 'block' ? .35 : .52);
  if (!b.roof) for (const s of b.sides) { const f = Frame.wall(B, s.ax, s.az, s.bx, s.bz, H); f.box('trim', 0, -.02, -.25, s.len, .06, .06, M.s, ''); }
  else if (!church && W.city.eaves[b.id]) roofline(B, b, W, H, M);
  else if (!church && b.k !== 'shed') { const n = 1 + (R() * 2 | 0); let best = 0, at = null; for (let i = 0; i < b.roof.v.length; i += 3) if (b.roof.v[i + 2] > best) { best = b.roof.v[i + 2]; at = i; } if (at !== null && best > 1) { const x = b.roof.v[at], z = b.roof.v[at + 1], f = new Frame(B, [x, H + best * .44 - 1, z], [1, 0, 0], [0, 0, 1]), w = .45 + R() * .35; f.box(M.m === 'plaster' && R() < .5 ? 'plaster' : 'ashlar', -w, 0, -.35, w, 2.1, .35, M.m === 'plaster' ? M.c : M.g, 'd'); f.box('trim', -w - .08, 2.1, -.43, w + .08, 2.22, .43, M.s, ''); for (const u of n > 1 ? [-w / 2, w / 2] : [0]) f.lathe('roof', [[.13, 0], [.12, .35], [.15, .36], [.15, .42], [0, .42]], u, 2.22, 0, 8, tone(C.roof[0], .9)); } }
}
