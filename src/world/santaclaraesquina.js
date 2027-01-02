// Corner of Rúa de Santa Clara and Avenida de Coimbra, from drives of 2019 to 2025 on Mapillary: the two houses with projecting galleries on the avenue (café, garages) and the set-back front of the convent with its green gate.
// Estimated: the western third of the house with the garages and the convent front above the second row of windows.
import * as THREE from 'three/webgpu';
import { Frame } from '../engine/geometry.js';
import { on } from './chapels.js';
import { balcony, gallery, random, sash, surround, wall } from './houses.js';
import { centred } from './lettering.js';
import { car } from './cars.js';
import { RED, BLUE, bar } from './roadsigns.js';
const lin = (h, a = 0) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; }, CAFE = 541690831, GARAGE = 541690830, CONVENT = 207113;
const FRONTS = { [CAFE]: [[336.7, -560.5], [354.1, -556.6]], [GARAGE]: [[317.6, -564.7], [336.7, -560.5]], [CONVENT]: [[398.6, -587.3], [394.4, -573.9]] };
const PALE = lin('#c2bbae', .15), CREAM = lin('#cfc6ae', .2), WHITE = lin('#e6e5df'), ORANGE = lin('#96602f'), DARK = [.04, .045, .05, .9], GREEN = lin('#1f4634'), STONE = lin('#857b6b', .5), IRON = lin('#26282a');
// Roadway of Avenida de Coimbra up to Rúa de Santa Clara and the cars parked along its south side, from the aerial picture of 2023
const ROAD = [314, -567, 319.6, -560.5, 325, -559, 336, -557.6, 349, -554.6, 363, -551.7, 370, -551.8, 374.5, -553.5, 368.5, -537.5, 366, -540, 361.1, -543.3, 358.9, -545.4, 353.7, -547, 344, -548.2, 330, -551, 316, -552.5, 310.5, -559.5, 307, -568];
const CARS = [[326.8, -553.2, 'hatch', '#8d9396'], [331.7, -552.1, 'saloon', '#2a2e33'], [336.7, -551.1, 'hatch', '#b9bdbd'], [341.6, -550.1, 'tall', '#d8d9d6'], [346.6, -549, 'hatch', '#3a4652'], [351.4, -548, 'saloon', '#c9cccb']];
export const esquinaSurface = fill => fill([ROAD], 'asphalt');
export function planSantaClaraEsquina(W) {
  for (const [x, z] of CARS) for (const d of [-1.4, 0, 1.4]) W.disc(x + d * .978, z + d * .205, 1);
  for (let i = 0; i < 8; i++) { const a = [352 - i * 3.1, -552.2 - i * .68]; W.city.paint.push(Object.assign([...a, a[0] - 1.5, a[1] - .33], { yellow: 1, all: 1 })); }
  for (const b of W.buildings) if (FRONTS[b.id]) { const t = on(FRONTS[b.id]), s = b.skip; b.skip = (...a) => t(...a) || !!s?.(...a); b.fit = b.done = 1; }
}
export function santaClaraEsquina(B, K, W, c) {
  for (const [x, z, kind, col] of CARS) car(B, x, z, 1.364, random(x * 7), W, kind, col);
  K.c = c; const face = id => { const b = W.buildings.find(b => b.id === id), [p, q] = FRONTS[id], y = Math.min(W.ground(...p), W.ground(...q)), f = Frame.wall(B, ...p, ...q, y); return [f, f.length, b.y + b.h - y, random(id), u => { const o = f.p(u, 0, .6); return W.ground(o[0], o[2]) - y; }]; };
  const H = (u, v, w, h) => ({ u: u - w / 2, v, w, h }), pane = (f, h, d = -.15) => f.rect('glass', h.u, h.v, h.u + h.w, h.v + h.h, d, DARK), fill = (f, h, col, d = -.14) => f.box('paint', h.u, h.v, d - .05, h.u + h.w, h.v + h.h, d, col, '');
  const ribs = (f, h, col, step = .3) => { for (let v = h.v + step; v < h.v + h.h; v += step) f.box('paint', h.u, v, -.14, h.u + h.w, v + .02, -.132, col.map((x, i) => i < 3 ? x * .6 : x), ''); };
  const sign = (f, u, v, crossed) => { const g = f.shift(u, 0, 0); for (const [r, w, col] of [[.25, .04, RED], [.19, .05, BLUE]]) { const P = Array.from({ length: 24 }, (_, i) => [Math.cos(Math.PI * i / 12) * r, v + Math.sin(Math.PI * i / 12) * r]); B.poly('paint', P.map(p => g.p(...p, w)), P, col, g.n); } bar(K, g, [-.14, v + .14], [.14, v - .14], .07, RED, .02); if (crossed) bar(K, g, [.14, v + .14], [-.14, v - .14], .07, RED, .02); };
  { // House with the café
    const [f, L, T, R, g] = face(CAFE), F = 4.15, G = 6.9, door = H(6.3, g(6.3), 1.35, 2.95), way = H(8.9, g(8.9) + .1, 1.15, 2.35), garage = H(2.7, g(2.7), 2, 2.3), small = H(10.45, g(10.4) + 1, 1, 1.55), wide = [H(13, g(13) + .85, 2.3, 1.7), H(15.9, g(15.9) + .85, 2.3, 1.55)], vents = [H(2.7, g(2.7) + 2.55, 1.5, .3), H(4.6, g(4.6) + 2.3, .75, .4)];
    const one = [H(1.1, F + .95, .55, 1.15), H(2.9, F + .85, .9, 1.3), H(5.6, F + .1, 1, 2.1), H(8.9, F + .1, 1, 2.1), H(12.2, F + .75, 1.6, 1.4), H(15.6, F + .75, 1.6, 1.4)];
    wall(f, 'plaster', 0, L, -1, F, [door, way, garage, small, ...wide, ...vents], PALE, { depth: .2 }); wall(f, 'plaster', 0, L, F, T, one, PALE, { depth: .16 });
    fill(f, garage, ORANGE); ribs(f, garage, ORANGE, .2); f.box('metal', garage.u + .75, garage.v, -.14, garage.u + .8, garage.v + 1.95, -.12, lin('#a9aaa8'), ''); f.box('metal', garage.u + 1.5, garage.v, -.14, garage.u + 1.55, garage.v + 1.95, -.12, lin('#a9aaa8'), ''); f.box('metal', garage.u + .75, garage.v + 1.92, -.14, garage.u + 1.55, garage.v + 1.97, -.12, lin('#a9aaa8'), '');
    for (const h of vents) { pane(f, h); for (let u = h.u + .07; u < h.u + h.w; u += .12) f.box('paint', u - .02, h.v, -.1, u + .02, h.v + h.h, -.05, WHITE, ''); }
    fill(f, door, GREEN); f.rect('glass', door.u + .08, door.v + 2.3, door.u + door.w - .08, door.v + 2.88, -.13, DARK); for (const s of [0, .66]) for (const [a, b] of [[.15, .8], [.95, 1.5], [1.65, 2.15]]) f.box('paint', door.u + .09 + s, door.v + a, -.14, door.u + .6 + s, door.v + b, -.115, GREEN, '');
    fill(f, way, WHITE); pane(f, { u: way.u + .12, v: way.v + .1, w: way.w - .24, h: way.h - .5 }, -.13); for (const h of [small, ...wide]) { f.rect('pane', h.u, h.v, h.u + h.w, h.v + h.h, -.16, [1, 1, 1, .4]); for (const [u, w] of [[h.u, .07], [h.u + h.w - .07, .07]]) f.box('paint', u, h.v, -.16, u + w, h.v + h.h, -.1, WHITE, ''); for (const v of [h.v, h.v + h.h - .07]) f.box('paint', h.u, v, -.16, h.u + h.w, v + .07, -.1, WHITE, ''); }
    // Curtains drawn to the sides of the wide windows
    for (const h of wide) for (const s of [0, 1]) for (let i = 0; i < 6; i++) { const x = s ? h.u + h.w - .2 - i * .12 : h.u + .08 + i * .12; f.box('plaster', x, h.v + .1 + i * .12, -.158, x + .12, h.v + h.h - .08, -.15 + .012 * (i % 2), lin(i % 2 ? '#d6d3c7' : '#c4c1b5'), ''); }
    // Black awning with the name
    { const u0 = 8.1, u1 = L - .1, v = g(13) + 3.15, d = .75, N = lin('#1d1e20'); B.poly('paint', [f.p(u0, v - .3, d), f.p(u1, v - .3, d), f.p(u1, v, .02), f.p(u0, v, .02)], [[0, 0], [9, 0], [9, 1], [0, 1]], N, [f.n[0] * .4, .9, f.n[2] * .4]); f.box('paint', u0, v - .55, d - .01, u1, v - .3, d + .01, N, ''); centred(K, f.shift(0, 0, d + .012), 'CAFE  BAR', (u0 + u1) / 2, v - .51, .16, { w: .012, r: .012, c: WHITE }); }
    for (const [i, h] of one.entries()) { sash(f, h, WHITE, R, { rows: 3, back: .1 }); if (i > 3) { f.box('paint', h.u, h.v + .5, -.09, h.u + h.w, h.v + h.h, -.05, lin('#d8d7d0'), ''); for (let v = h.v + .55; v < h.v + h.h; v += .09) f.box('paint', h.u, v, -.05, h.u + h.w, v + .012, -.046, lin('#a9a8a2'), ''); } }
    balcony(f, 4.4, 7.1, F, PALE, .75); balcony(f, 7.5, 10.4, F, PALE, .85); f.box('wood', 7.56, F + .08, .74, 10.34, F + .98, .76, lin('#a98a4f'), '');
    f.box('plaster', .2, G - .25, 0, L, G + .05, .95, WHITE, ''); gallery(f, .25, L - .05, G + .05, (G + T) / 2, WHITE, R, .9); gallery(f, .25, L - .05, (G + T) / 2, T - .08, WHITE, R, .9); K.rod(f, [0.1, F - .2, .04], [8, F - .1, .04], .025, 'iron', 5, IRON); sign(f, 2.3, g(2.3) + 2.95); sign(f, 1.5, g(1.5) + 2.5, 1);
  }
  { // House with the garages: three projecting bays of two glazed storeys
    const [f, L, T, R, g] = face(GARAGE), F = 5.1, G = 8.1, E = L - 1.5, big = H(L - 3, g(L - 3), 2.5, 2.5), low = H(L - 6.6, g(L - 6.6), 2, 2.4), door = H(L - 10, g(L - 10), 1.2, 2.6), west = [H(3, g(3), 1.1, 2.4), H(6, g(6) + 1, 1.2, 1.2)], one = [L - 3, L - 6.6, L - 9.6, L - 13, L - 16.6].map((u, i) => H(u, F + .2, i ? .95 : 1.15, 1.75));
    wall(f, 'plaster', 0, E, -1, F, [big, low, door, ...west], CREAM, { depth: .2 }); wall(f, 'plaster', 0, E, F, T, one.slice().sort((a, b) => a.u - b.u), CREAM, { depth: .16 }); f.box('ashlar', E, -1, -.3, L, T, .02, c, '');
    for (const h of [big, low]) { fill(f, h, ORANGE); ribs(f, h, ORANGE, .22); } for (const h of [door, west[0]]) fill(f, h, lin('#3a2f2a')); sash(f, west[1], WHITE, R, { rows: 2 }); for (const h of one) sash(f, h, WHITE, R, { rows: 4, back: .06 });
    for (const [a, b] of [[E - 6.3, E - .2], [E - 12.1, E - 6.8], [.3, E - 12.6]]) { f.box('plaster', a, G - .3, 0, b, G + .05, .95, WHITE, ''); gallery(f, a + .15, b - .5, G + .05, (G + T) / 2, WHITE, R, .9); gallery(f, a + .15, b - .5, (G + T) / 2, T - .08, WHITE, R, .9); f.box('plaster', b - .5, G - .05, 0, b, T - .08, .95, CREAM, ''); K.rod(f, [b + .25, .5, .06], [b + .25, T - .3, .06], .05, 'paint', 7, lin('#a9a79c')); }
    sign(f, L - 3.6, g(L - 3.6) + 3.3); sign(f, L - 6.9, g(L - 6.9) + 3.3, 1);
  }
  { // Convent: rubble with a gate under a flat arch of long stones, a niche above it and small barred windows with splayed frames
    const [f, L, T, R, g] = face(CONVENT), y = g(3.9), gate = H(3.9, y, 2.05, 2.85), low = [8.6, 12.7].map(u => H(u, y + 2.1, .85, .62)), high = [.9, 8.6, 12.7].map(u => H(u, y + 4, .85, .62)), niche = H(3.9, y + 4.25, .8, 1.5);
    wall(f, 'rubble', 0, L, -1, y + 3.3, [gate, ...low], STONE, { depth: .4 }); wall(f, 'rubble', 0, L, y + 3.3, T, [high[0], niche, ...high.slice(1)], STONE, { depth: .4 });
    fill(f, gate, lin('#2d5a4c'), -.3); f.box('paint', gate.u + gate.w / 2 - .01, gate.v, -.3, gate.u + gate.w / 2 + .01, gate.v + gate.h, -.29, IRON, ''); f.box('paint', gate.u + 1.2, gate.v + 1.25, -.3, gate.u + 1.45, gate.v + 1.5, -.285, lin('#3a6a5b'), '');
    for (const s of [0, 1]) for (let i = 0; i < 6; i++) { const w = i % 2 ? .75 : .45, a = s ? gate.u + gate.w : gate.u - w; f.box('ashlar', a, y + i * .475, -.3, a + w, y + (i + 1) * .475, .03, c, ''); }
    for (let i = 0; i < 7; i++) { const q = (k, v) => [3.9 + (k - 3.5) * (v ? .5 : gate.w / 7), y + 2.85 + (v ? .62 + .1 * (3.5 - Math.abs(k - 3.5)) : 0)], P = [q(i, 0), q(i + 1, 0), q(i + 1, 1), q(i, 1)]; B.poly('ashlar', P.map(p => f.p(...p, .035)), P, c.map((v, j) => j < 3 ? v * (.9 + .07 * (i % 3)) : v), f.n); }
    f.box('trim', 2.95, y + 3.95, 0, 4.85, y + 4.12, .3, c, ''); f.box('trim', 3.15, y + 4.12, 0, 4.65, y + 4.25, .18, c, ''); f.rect('ashlar', niche.u, niche.v, niche.u + niche.w, niche.v + niche.h, -.36, K.dark); surround(f, niche, c, .2, .1, false); K.statue(f, 3.9, niche.v, -.15, 1.15);
    for (const h of [...low, ...high]) { pane(f, h, -.34); surround(f, h, c, .24, .03); for (let u = h.u + .12; u < h.u + h.w; u += .14) f.box('iron', u - .01, h.v, -.12, u + .01, h.v + h.h, -.1, IRON, ''); for (const k of [.3, .68]) f.box('iron', h.u, h.v + h.h * k, -.12, h.u + h.w, h.v + h.h * k + .02, -.1, IRON, ''); }
    for (const d of [0, .07]) { let a = [5.6, y + 3.45 + d, .06]; for (let i = 1; i <= 10; i++) { const b = [5.6 + (L - 5.6) * i / 10, y + 3.5 + d - (i % 3) * .03, .06]; K.rod(f, a, b, .018, 'iron', 4, IRON); a = b; } } f.box('paint', 5.35, y + 2.9, .03, 5.7, y + 3.3, .14, lin('#b9bab5'), ''); f.box('trim', 5.35, y + 2, .02, 5.85, y + 2.25, .05, lin('#c9c2b1'), '');
  }
}
