// The modern stretch before San Lázaro, from photographs of 2016 and street panoramas of 2026: glass shops with blue panels in front of eight concrete blocks with blind
// ends, glazed corners and maroon canopies, the paved footway in front of them, street lamps, and cars in the mapped parking bays.
import * as THREE from 'three/webgpu';
import { Builder, Frame } from '../engine/geometry.js';
import { random, wall } from './houses.js';
import { freeze } from './city.js';
import { evergreen } from './dressing.js';
const lin = (h, a = .45) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, BLUE = lin('#3b5479'), NAVY = lin('#2c3f5e'), STONE = lin('#b4b3ae', .2), JOINT = lin('#6d6e69'), RED = lin('#7a2434'), TEAL = lin('#3f6763', .8), SHUTTER = lin('#7c7870'), STEEL = lin('#5c6166'), DARK = lin('#1a1d20');
const SHOPS = [420651558, 420651562, 420651563, 420651564], LONG = [130069166, 130069167, 130069169, 130069171], BLOCKS = [...LONG, 130069163, 130069164, 130069168, 130069170];
// Eaves and underside of the overhanging end above the street, measured on the panoramas
const size = id => LONG.includes(id) ? { top: 19.4, soffit: 7.2, floors: 4 } : { top: 16.2, soffit: 6.6, floors: 3 };
// Open way, 12 m wide, through the easternmost shop building to the court behind it
const PASSAGE = [[2614.9, -634.3], [2627.1, -634.7], [2627.1, -624], [2614.9, -623.5]];
// Tree clipped by nature to a tall cone, in front of the open way
const LIME = [2627.6, -639.2];
const PAINT = ['#d9dadb', '#d9dadb', '#8d9196', '#2a2d31', '#24324d', '#7a1f1e', '#b9bcbf', '#55606a'];
const pairs = r => Array.from({ length: r.length / 2 }, (_, i) => [r[2 * i], r[2 * i + 1]]), inside = (p, x, z) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
const canopy = b => String(b.id).endsWith('4948607');
// Before the ground is drawn: the footway reaches from the shops to the kerb, and the outlines get the heights of the photographs.
export function pave(W) {
  W.areas.push({ k: 'square', s: 'paving_stones', n: '', r: [[2648, -645.6, 2570, -644.4, 2567.6, -640.7, 2509, -638.9, 2507, -640.6, 2488, -639.8, 2447, -641, 2415, -638.9, 2386, -639, 2352, -640.4, 2350, -618, 2371, -619, 2650, -622]], a: 6500 });
  W.trees = W.trees.filter(t => Math.hypot(t[0] - LIME[0], t[1] - LIME[1]) > 2); for (const t of W.trees) if (Math.hypot(t[0] - 2614.47, t[1] + 637.54) < 1) t[2] = 7; W.disc(...LIME, .35);
  W.fill(PASSAGE.flat(), 0); for (const x of [2617.6, 2620.9, 2624.2]) for (const z of [-633.2, -625.6]) W.disc(x, z, .25);
  for (const b of W.buildings) { if (SHOPS.includes(b.id)) { b.skip = () => true; b.done = 1; b.fit = 1; b.roof = null; b.h = 5.3; } if (BLOCKS.includes(b.id)) { b.skip = () => true; b.done = 1; b.fit = 1; b.roof = null; b.h = size(b.id).top; } if (canopy(b)) { b.skip = () => true; b.done = 1; b.fit = 1; b.roof = null; b.h = .3; } }
}
export function valino(scene, W, M) {
  const out = [], put = (x, z, draw) => { const B = new Builder(x, W.ground(x, z), z); draw(B); const g = B.build(M); scene.add(g); freeze(g); out.push({ g, x, z, on: null }); };
  for (const b of W.buildings) if (b.done && (SHOPS.includes(b.id) || BLOCKS.includes(b.id))) { const r = pairs(b.r[0]), x = r.reduce((s, p) => s + p[0], 0) / r.length, z = r.reduce((s, p) => s + p[1], 0) / r.length; put(x, z, B => (SHOPS.includes(b.id) ? shop : block)(B, b, r, W, [x, z])); }
  for (const b of W.buildings) if (LONG.includes(b.id)) { const r = pairs(b.r[0]), z = Math.min(...r.map(p => p[1])), p = r.find(p => p[1] === z); put(p[0] - 14, z + 8, B => shelter(B, p[0] - 26, z + 5.2, p[0] - 4.5, z + 12.6, W)); }
  put(...LIME, B => { const [x, z] = LIME, y = W.ground(x, z); new Frame(B, [x, y, z], [1, 0, 0], [0, 0, 1]).lathe('wood', [[.2, -.3], [.15, .6], [.12, 3]], 0, 0, 0, 10, lin('#6a6256')); evergreen(B, x, y + 1.9, z, 2.5, 9.6, lin('#8a9c66', .3)); });
  const lots = W.areas.filter(a => a.k === 'parking').map(a => pairs(a.r[0])).filter(p => W.onRoute(...p[0]).d < 60 && p[0][0] > 1500); for (const p of lots) put(p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length, B => lot(B, p, W));
  return { parts: out, update(x, z) { for (const o of out) { const d = Math.hypot(o.x - x, o.z - z), v = d < 650, c = d < 90; if (v !== o.g.visible) o.g.visible = v; if (c !== o.on) { o.on = c; for (const m of o.g.children) m.layers[c ? 'enable' : 'disable'](1); } } } };
}
const walls = function* (B, r, W) { for (let i = 0; i < r.length; i++) { const a = r[(i + 1) % r.length], b = r[i], y = Math.max(W.ground(...a), W.ground(...b)), f = Frame.wall(B, ...a, ...b, y); if (f.length > .1) yield [f, y, f.length]; } };
// One storey: piers and a deep band of dark blue panels, tall panes, some bays closed with dark red boards.
function shop(B, b, r, W) {
  const R = random(b.id); for (const [f, y, L] of walls(B, r, W)) {
    const H = b.y + b.h - y, V = H - 1.45, n = Math.max(1, Math.round(L / 3)), s = L / n, hs = [], gap = b.id === 420651564 && L > 40 ? PASSAGE.map(([x, z]) => (x - f.o[0]) * f.t[0] + (z - f.o[2]) * f.t[2]) : null, low = gap ? Math.min(...gap) : L, high = gap ? Math.max(...gap) : L, sill = u => gap && f.n[2] < 0 && u > high ? .95 : .28; if (L < 2) { f.rect('paint', 0, -1, L, H, 0, BLUE); continue; } for (const [p, q] of gap ? [[0, low], [high, L]] : [[0, L]]) { const k = Math.max(1, Math.round((q - p) / 3)), e = (q - p) / k, own = []; for (let i = 0; i < k; i++) own.push({ u: p + e * i + .32, v: sill(p + e * i), w: e - .64, h: V - sill(p + e * i) }); wall(f, 'paint', p, q, -1, H, own, BLUE, { depth: .3, reveal: 'paint', rc: NAVY }); hs.push(...own); if (p && f.n[2] < 0) for (const h of own) f.box('fine', h.u, -.1, -.1, h.u + h.w, h.v, .012, STONE, ''); }
    if (gap) { f.box('paint', low, V, -.3, high, H, 0, BLUE, ''); if (f.n[2] < 0) passage(f, low, high, V, L); }
    hs.forEach((h, i) => { const k = R(); if (k < .16) { f.rect('paint', h.u, h.v, h.u + h.w, h.v + h.h, -.12, SHUTTER); for (let v = h.v + .12; v < h.v + h.h; v += .12) f.box('paint', h.u, v, -.12, h.u + h.w, v + .02, -.105, STEEL, ''); return; } f.rect(k < .75 ? 'pane' : 'display', h.u, h.v, h.u + h.w, h.v + h.h, -.24, k < .75 ? [1, 1, 1, R()] : [1, 1, 1, R()]); for (const e of [0, .5, 1]) f.box('paint', h.u + e * (h.w - .06), h.v, -.24, h.u + e * (h.w - .06) + .06, h.v + h.h, -.16, DARK); f.box('paint', h.u, h.v + h.h - .75, -.24, h.u + h.w, h.v + h.h - .69, -.16, DARK); if (i % 4 === 1) f.box('paint', h.u + h.w * .5 + .1, h.v + .9, -.16, h.u + h.w * .5 + .14, h.v + 1.7, -.1, STEEL); });
    for (let v = V + .48; v < H - .1; v += .48) f.box('paint', 0, v - .012, 0, L, v + .012, .008, NAVY, ''); for (let i = 0; i <= n * 2; i++) f.box('paint', Math.min(L - .02, s * i / 2), V, 0, Math.min(L, s * i / 2 + .02), H, .008, NAVY, ''); f.box('metal', -.03, H - .06, -.2, L + .03, H + .05, .05, STEEL, '');
    for (let u = 2.2; u < L - 2; u += 5.7) { f.box('iron', u - .02, H - .5, 0, u + .02, H - .46, .7, DARK, ''); f.box('iron', u - .16, H - .58, .6, u + .16, H - .44, .85, DARK, ''); }
  }
}
// The way through: dark ceiling with beams, blue and glazed sides, maroon posts in two rows, paving
function passage(f, a, b, V, L) {
  const D = 10.4, B = f.B, q = (u, v, w) => f.p(u, v, w), CEIL = lin('#35322e'), POST = lin('#532329'); B.quad('paint', q(a, V, -D), q(b, V, -D), q(b, V, 0), q(a, V, 0), 0, 0, 1, 1, CEIL, [0, -1, 0]); for (let w = -2; w > -D; w -= 2) f.box('paint', a, V - .22, w - .12, b, V, w + .12, CEIL, '');
  for (const [u, s] of [[a, 1], [b, -1]]) { f.box('paint', Math.min(u, u - s * .2), -1, -D, Math.max(u, u - s * .2), V, 0, BLUE, ''); for (let w = -1.2; w > -D + 2; w -= 2.4) { const e = u + s * .02; B.quad('pane', ...(s > 0 ? [q(e, .5, w), q(e, .5, w - 2), q(e, V - .3, w - 2), q(e, V - .3, w)] : [q(e, .5, w - 2), q(e, .5, w), q(e, V - .3, w), q(e, V - .3, w - 2)]), 0, 0, 2, 3, [1, 1, 1, .5], f.t.map(v => v * s)); } }
  for (const u of [a + 2.9, a + 6.2, a + 9.5]) for (const w of [-1.4, -9]) f.box('paint', u - .15, -1, w - .15, u + .15, V, w + .15, POST, '');
}
// Concrete block: the ends hang over the street without windows, the set-back corners beside them are glazed from the first floor up, the long sides have bands of windows.
function block(B, b, r, W, m) {
  const { top, soffit, floors } = size(b.id), grid = (f, h, step) => { f.rect('glass', h.u, h.v, h.u + h.w, h.v + h.h, -.22, TEAL); const n = Math.max(1, Math.round(h.w / 1.2)), k = Math.max(1, Math.round(h.h / step)); for (let i = 0; i <= n; i++) f.box('paint', h.u + h.w * i / n - .03, h.v, -.22, h.u + h.w * i / n + .03, h.v + h.h, -.14, DARK, ''); for (let i = 0; i <= k; i++) f.box('paint', h.u, h.v + h.h * i / k - .03, -.22, h.u + h.w, h.v + h.h * i / k + .03, -.14, DARK, ''); };
  for (const [f, y, L] of walls(B, r, W)) {
    const H = b.y + top - y, S = b.y + soffit - y, long = L > 25, G = long ? 4.2 : S, each = (H - S - .9) / floors, hs = [];
    if (long) for (let k = long && L > 40 ? -1 : 0; k < floors; k++) for (const [p, q] of [[.05, .47], [.51, .95]]) hs.push({ u: L * p, v: S + .9 + each * k, w: L * (q - p), h: 1.25 }); else if (L < 8) hs.push({ u: L * .16, v: G + .7, w: L * .76, h: H - G - 2 });
    const V = hs.filter(h => h.v > G + .2);
    f.rect('fine', 0, -1.5, L, G, long ? -.9 : -1.6, lin('#77746c')); if (long) { for (let u = 1; u < L - 3; u += 3.4) f.rect('pane', u, .3, u + 2.6, 3.4, -.86, [1, 1, 1, .8]); for (let u = .3; u < L; u += 6.8) f.box('fine', u, -1.5, -.55, u + .45, G, -.1, STONE, ''); } else if (L > 8) for (const u of [.3, L / 2, L - .3]) f.box('paint', u - .14, -1.5, -.5, u + .14, G, -.22, RED, '');
    B.quad('paint', f.p(0, G, -1.65), f.p(L, G, -1.65), f.p(L, G, 0), f.p(0, G, 0), 0, 0, L, 1, long ? lin('#77776f') : RED, [0, -1, 0]);
    wall(f, 'plaster', 0, L, G, H, V, STONE, { depth: .3 }); for (const h of V) grid(f, h, long ? 1.3 : each / 2);
    for (let v = G + 1.05; v < H; v += 1.05) { let u = 0; for (const h of V.filter(h => v > h.v - .02 && v < h.v + h.h + .02)) { f.box('paint', u, v - .012, 0, h.u, v + .012, .006, JOINT, ''); u = h.u + h.w; } f.box('paint', u, v - .012, 0, L, v + .012, .006, JOINT, ''); }
    f.box('metal', -.03, H - .05, -.25, L + .03, H + .08, .06, STEEL, '');
  }
  const flat = (q, y, c) => { for (const t of THREE.ShapeUtils.triangulateShape(q.map(p => new THREE.Vector2(...p)), [])) { const o = t.map(i => [q[i][0], y, q[i][1]]); if ((o[1][0] - o[0][0]) * (o[2][2] - o[0][2]) - (o[2][0] - o[0][0]) * (o[1][2] - o[0][2]) > 0) o.reverse(); B.poly('paint', o, o.map(p => [p[0], p[2]]), c, [0, 1, 0]); } };
  const y = b.y + top; flat(r, y - .02, lin('#8b8a84')); let e = null; for (const w of walls(B, r, W)) if (!e || w[2] > e[2]) e = w; const [f, y0, L] = e; f.box('paint', 1, y - y0 - .1, -9.5, L - 1, y - y0 + 1.1, -2.2, RED);
}
// Walkway beside each long block: a flat maroon roof on two rows of square posts.
function shelter(B, x0, z0, x1, z1, W) {
  const y = Math.max(W.ground(x0, z0), W.ground(x1, z0), W.ground(x0, z1), W.ground(x1, z1)) + 3.5, f = new Frame(B, [x0, y, z0], [1, 0, 0], [0, 0, 1]); f.box('paint', 0, 0, 0, x1 - x0, .55, z1 - z0, RED);
  for (const z of [z0 + .7, z1 - .7]) for (let x = x0 + .8; x < x1; x += 5) { const g = W.ground(x, z); f.box('paint', x - x0 - .13, g - y - .3, z - z0 - .13, x - x0 + .13, 0, z - z0 + .13, RED, ''); W.disc(x, z, .25); }
}
// Tall post with a flat lamp over the road and a small one over the footway.
export function post(B, x, z, W, dx = 0, dz = -1) { if (W.blocked(x, z)) return; const f = new Frame(B, [x, W.ground(x, z) - .05, z], [dz, 0, -dx], [dx, 0, dz]); f.lathe('iron', [[.12, 0], [.12, .5], [.075, .55], [.05, 7.9], [0, 7.92]], 0, 0, 0, 10, DARK); f.box('iron', -.03, 7.7, 0, .03, 7.78, .7, DARK, ''); f.box('iron', -.17, 7.72, .5, .17, 7.86, 1.25, DARK, ''); f.box('iron', -.02, 4.2, -.5, .02, 4.26, 0, DARK, ''); f.box('iron', -.13, 4.2, -.9, .13, 4.3, -.4, DARK, ''); W.disc(x, z, .2); }
function lot(B, p, W) {
  // Rows along the longest side; bays 2.5 m wide in deep areas, cars nose to tail in narrow strips
  let best = 0, e = null; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > best) { best = l; e = [a, b]; } } const t = [(e[1][0] - e[0][0]) / best, (e[1][1] - e[0][1]) / best], n = [-t[1], t[0]], R = random(Math.round(Math.abs(e[0][0]) * 7)); let w1 = -1e9, w0 = 1e9, u0 = 1e9, u1 = -1e9; for (const q of p) { const w = (q[0] - e[0][0]) * n[0] + (q[1] - e[0][1]) * n[1], u = (q[0] - e[0][0]) * t[0] + (q[1] - e[0][1]) * t[1]; w0 = Math.min(w0, w); w1 = Math.max(w1, w); u0 = Math.min(u0, u); u1 = Math.max(u1, u); }
  const deep = w1 - w0 > 7, step = deep ? 2.6 : 5.4; for (const w of deep ? [w0 + 2.7, ...(w1 - w0 > 15 ? [w1 - 2.7] : [])] : [(w0 + w1) / 2]) for (let u = u0 + step / 2; u < u1; u += step) { if (R() < .28) continue; const x = e[0][0] + t[0] * u + n[0] * w, z = e[0][1] + t[1] * u + n[1] * w; if (!inside(p, x, z) || W.blocked(x, z) || W.onRoute(x, z).d < 3) continue; let a = deep ? Math.atan2(n[0], n[1]) : Math.atan2(t[0], t[1]); if (R() < .5) a += Math.PI; car(B, x, z, a + (R() - .5) * .04, R, W); }
}
// A small hatchback: two outlines joined across the width, with panes, lamps and wheels.
function car(B, x, z, a, R, W) {
  const n = [Math.sin(a), 0, Math.cos(a)], t = [n[2], 0, -n[0]], y = W.ground(x, z), front = W.ground(x + n[0] * 1.3, z + n[2] * 1.3), pitch = (front - y) / 1.3, f = new Frame(B, [x, y, z], t, n), c = lin(PAINT[R() * PAINT.length | 0], .2), k = .94 + R() * .14, P = (u, v, w) => f.p(u, v * k + w * pitch, w);
  const low = [[-2.02, .32], [-2.06, .62], [-1.98, .92], [-1.2, .98], [.95, .94], [1.75, .8], [2.02, .62], [2.04, .32]], N = low.length; for (let i = 0; i + 1 < N; i++) { const [w, v] = low[i], [q, o] = low[i + 1], s = i === 0 || i === N - 2 ? .8 : .86; B.quad('paint', P(-s, v, w), P(s, v, w), P(s, o, q), P(-s, o, q), 0, 0, 1.7, .6, c); }
  for (const g of [-1, 1]) { for (let i = 1; i + 1 < N; i++) { const [w, v] = low[i], [q, o] = low[i + 1]; B.quad('paint', P(g * .86, .32, w), P(g * .86, .32, q), P(g * .86, o, q), P(g * .86, v, w), 0, 0, 1, 1, c); } B.quad('paint', P(g * .84, .32, -2.02), P(g * .84, .32, 2.02), P(g * .8, .2, 1.9), P(g * .8, .2, -1.9), 0, 0, 4, .2, DARK); }
  const roof = [[-1.95, .93, .8], [-1.62, 1.44, .64], [-.2, 1.5, .66], [.35, 1.42, .66], [1.05, .93, .8]]; for (let i = 0; i + 1 < roof.length; i++) { const [w, v, s] = roof[i], [q, o, e] = roof[i + 1], pane = i === 0 || i === 3; B.quad(pane ? 'pane' : 'paint', P(-s, v, w), P(s, v, w), P(e, o, q), P(-e, o, q), 0, 0, 1.3, .7, pane ? [1, 1, 1, .85] : c); }
  for (const g of [-1, 1]) { const S = roof.map(([w, v, s]) => P(g * s, v, w)); B.poly('pane', S, roof.map(([w, v]) => [w, v]), [1, 1, 1, .85]); for (const w of [-1.28, -.35]) { const q = roof.length; B.quad('paint', P(g * .815, .93, w), P(g * .815, .93, w + .09), P(g * .675, 1.46, w + .09), P(g * .675, 1.46, w), 0, 0, .1, .5, DARK); } f.box('paint', g > 0 ? .84 : -1, .92 * k + .7 * pitch, .62, g > 0 ? 1 : -.84, 1.05 * k + .7 * pitch, .8, c, '');
    for (const w of [-1.28, 1.28]) { const o = P(g * .8, .32, w), q = new Frame(B, o, [-n[0] * g, 0, -n[2] * g], [t[0] * g, 0, t[2] * g]); const ring = (r, d, m, col) => { for (let i = 0; i < 14; i++) { const A = Math.PI * i / 7, C = Math.PI * (i + 1) / 7; B.poly(m, [q.p(0, 0, d), q.p(Math.cos(A) * r, Math.sin(A) * r, d), q.p(Math.cos(C) * r, Math.sin(C) * r, d)], [[0, 0], [1, 0], [1, 1]], col, q.n); } }; ring(.315, .075, 'paint', lin('#121314')); ring(.205, .085, 'paint', lin('#8d9194')); ring(.06, .09, 'paint', lin('#3a3c3e')); }
    f.box('paint', g * .62 - .17, .62 * k + 1.9 * pitch, 1.86, g * .62 + .17, .76 * k + 1.9 * pitch, 2, lin('#dfe3e4'), ''); f.box('paint', g * .72 - .1, .68 * k - 2 * pitch, -2.06, g * .72 + .1, .9 * k - 2 * pitch, -1.95, lin('#8c1513'), ''); }
  f.box('paint', -.26, .42 * k + 2 * pitch, 2, .26, .53 * k + 2 * pitch, 2.05, lin('#e6e7e4'), ''); f.box('paint', -.26, .55 * k - 2 * pitch, -2.08, .26, .66 * k - 2 * pitch, -2.03, lin('#e6e7e4'), ''); for (const w of [-1.2, 0, 1.2]) W.disc(x + n[0] * w, z + n[2] * w, .85);
}
