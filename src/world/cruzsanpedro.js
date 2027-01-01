// Rúa da Cruz de San Pedro, both sides of the narrow part, from a walk of November 2017 and a drive of September 2024 on Mapillary; two long walls of Ruela das Fontiñas from the same walk.
// Positions are shares of each front from left to right for a viewer in the street, heights are metres above the base of the front. Upper windows that no picture shows are left out.
import * as THREE from 'three/webgpu';
import { front, planFronts } from './alleruulloa.js';
import { railing, random } from './houses.js';
import { planTerrace, terrace } from './terrace.js';
const lin = (h, a = .2) => { const c = new THREE.Color(h); return [c.r, c.g, c.b, a]; };
const WHITE = '#ecebe6', GREEN = '#1a3d31', BLUE = '#34474c', DARK = '#26292a', GRAN = lin('#a4957a', .5), LIME = lin('#e0dfda', .35), FOOT = lin('#8f98a5', .5), IRON = lin('#202324');
// eave: height of the eaves above sea level; c: colour of the wall; up: granite panels between two openings [position, width, from, to]; foot: height of the painted base; pipe: rain pipe
const F = {
  cornerSouth: { id: 98642022, eave: 283.8, c: lin('#dcdcd8', .9), foot: [.55, '#a3a49f'], e: [[850.6, -71.9], [858.2, -71.9]], h: [[.45, .75, .85, 1.15, 'w', GREEN], [.43, 3.35, .85, 1.1, 'w', GREEN]] },
  corner: { id: 98642022, eave: 283.8, c: lin('#dcdcd8', .9), foot: [.55, '#a3a49f'], e: [[858.2, -71.9], [859, -77.6]], h: [[.36, .6, .75, 1.6, 'w', GREEN], [.78, .6, .75, 1.6, 'w', GREEN], [.36, 3.35, .8, 1.1, 'w', GREEN], [.78, 3.35, .8, 1.1, 'w', GREEN]] },
  number8: { id: 98642028, eave: 283.9, c: LIME, rough: 1, pipe: .985, e: [[859, -77.6], [859.1, -85.2]], h: [[.22, 0, 1.05, 2.15, 'B', WHITE], [.62, 0, 1.05, 2.15, 'D', WHITE], [.87, 1, .7, 1.15, 'B', WHITE], [.22, 3.4, .95, 1.1, 'w', WHITE], [.86, 3.3, .9, 1.15, 'w', WHITE]], up: [[.22, 1.5, 2.3, 3.4], [.86, 1.1, 2.3, 3.3]] },
  number10: { id: 98642023, eave: 285.2, c: lin('#c4c1b6', 1), e: [[859.1, -85.2], [855.3, -94.5]], h: [[.27, .7, 1.45, 1.55, 'w', WHITE], [.55, 0, .9, 2.15, 'M', WHITE], [.7, 1.3, .4, .75, 'O', DARK], [.42, 3.7, 1, 1.35, 'w', WHITE], [.62, 3.7, .95, 1.35, 'w', WHITE], [.75, 4.2, .4, .6, 'O', DARK]], up: [[.42, 1.3, 2.5, 3.7], [.62, 1.25, 2.5, 3.7]] },
  number9: { id: 98642016, eave: 285.7, c: LIME, e: [[855.3, -94.5], [852.3, -100.2]], h: [[.19, 0, 1.4, 2.15, 'f', GREEN], [.55, 0, 1, 2.15, 'D', GREEN], [.86, .6, .65, 1.5, 'w', GREEN], [.19, 4.05, 1, 1.45, 'w', BLUE], [.85, 4.05, .95, 1.45, 'w', BLUE]], up: [[.85, 1.15, 2.85, 4.05]] },
  number3: { id: 97262940, eave: 284.7, c: LIME, pipe: .985, e: [[862.6, -95.3], [862.1, -86.3]], h: [[.2, .75, .75, 1.35, 'w', WHITE], [.5, 0, 1.45, 2.85, 'D', DARK], [.79, .75, .75, 1.35, 'w', WHITE], [.2, 4, .9, 1.35, 'w', WHITE], [.5, 4, .9, 1.35, 'w', WHITE], [.79, 4, .9, 1.35, 'w', WHITE]] },
  garage: { id: 97262940, eave: 284.7, c: lin('#d6d3cb', .9), e: [[875.4, -86.5], [875.4, -90]], h: [[.5, 0, 2.5, 2.6, 'G', WHITE], [.5, 3.5, 1.15, 1.35, 'w', WHITE], [.5, 6.15, 1.15, 1.35, 'w', WHITE]] },
  square: { id: 97262940, eave: 284.7, c: lin('#d6d3cb', .9), stone: 2.9, e: [[875.4, -90], [869.7, -95]], h: [[.17, 3.5, 1, 1.45, 'w', WHITE], [.5, 3.5, .8, 1.3, 'w', WHITE], [.82, 3.5, 1, 1.45, 'w', WHITE], [.17, 6.1, 1, 1.35, 'w', WHITE], [.5, 6.1, .8, 1.3, 'w', WHITE], [.82, 6.1, 1, 1.35, 'w', WHITE]] },
  plain: { id: 99013059, eave: 283.9, c: lin('#c6c9cb', 1), foot: [.5, '#7f8896'], pipe: .985, e: [[862.1, -86.3], [861.7, -78.6]], h: [[.12, 0, .85, 2.05, 'D', DARK], [.27, 3.3, .8, 1.35, 'w', DARK]], up: [[.27, 1.05, 2.05, 3.3]] },
  number5: { id: 99013151, eave: 283.9, c: LIME, e: [[861.7, -78.6], [861.5, -74.6]], h: [] },
  number5door: { id: 99013151, eave: 283.9, c: LIME, e: [[861.5, -74.6], [860.2, -70.1]], h: [[.27, 0, 1.45, 2.15, 'D', GREEN], [.27, 3.35, .95, 1.3, 'w', WHITE]], up: [[.27, 2.05, 2.15, 3.35]] },
  number7: { id: 99013079, eave: 283.6, c: LIME, foot: [.45, '#9a9f9f'], e: [[860.2, -70.1], [857.1, -63.2]], h: [[.3, 0, .95, 2.1, 'D', GREEN], [.77, .65, .8, 1.45, 'B', GREEN], [.3, 3.35, .8, 1.15, 'w', GREEN], [.77, 3.35, .8, 1.15, 'w', GREEN]], up: [[.3, 1.05, 2.1, 3.35], [.77, 1.05, 2.1, 3.35]] },
  number5A: { id: 99013147, eave: 283.8, c: lin('#cfcec6', 1), plain: 1, e: [[857.1, -63.2], [853.5, -58.8]], h: [[.27, .75, .7, 1.35, 'O', DARK], [.53, .75, .75, 1.35, 'O', DARK], [.85, 0, 1.05, 2.25, 'O', DARK], [.27, 3.45, .65, 1.25, 'w', WHITE], [.53, 3.45, .75, 1.3, 'w', WHITE], [.85, 3.45, .85, 1.35, 'w', WHITE]] },
  number1: { id: 99013068, eave: 283.8, c: LIME, foot: [.3, '#6b7480'], e: [[853.5, -58.8], [849.4, -53.5]], h: [[.17, 0, .95, 2.15, 'D', '#dcd9de'], [.51, 0, 1.35, 2.5, 'f', WHITE], [.17, 3.15, .9, 2.05, 'f', WHITE], [.51, 3.15, 1.2, 2.05, 'f', WHITE]], up: [[.17, 1.25, 2.15, 3.15], [.51, 1.65, 2.5, 3.15]] },
};
const T = {
  // White house with granite bands above the green garage; its gallery hangs over the south end
  1235861320: [617.2, -58.5, 0, '#dddcd7', { g: 3.9, G: 'G.1:2.5#1f5a44 B.34:.9 B.6:.9 D.85:1.1#1f4a3a', U: ['w4:1.05', 'w4:1.1'], at: [[.1, .36, .61, .86], [.1, .36, .61, .86]], t: 's', y: [[.02, .24, 1, 1, '#ecebe6', .5]], a: [[0, .03, 0, 11, '#a4957a', 'ashlar'], [0, 1, 3.55, 3.8, '#a4957a', 'ashlar'], [0, 1, 6.5, 6.7, '#a4957a', 'ashlar']] }],
  // House on the steep part of the lane: cream upright strips, barred windows and low openings of the basement
  97405024: [596.5, -28.2, 0, '#dcdee0', { g: 2.6, m: 'plaster', gc: '#cdbfa6', G: 'O.17:.7 O.42:.9 O.68:1.1', U: ['w3:1', 'w3:1', 'w3:1'], at: [[.17, .42, .68], [.17, .42, .68], [.17, .42, .68]], t: '#cdbfa6', f: '#8f9294', a: [[.07, .1, 2.6, 11.4, '#cdbfa6', 'plaster'], [.26, .32, 2.6, 11.4, '#cdbfa6', 'plaster'], [.52, .58, 2.6, 11.4, '#cdbfa6', 'plaster'], [.77, .8, 2.6, 11.4, '#cdbfa6', 'plaster']] }],
};
const LANE = [857, -99, 858.9, -94, 860.5, -86, 860.3, -77, 859.2, -71.5, 855.2, -64.5, 851.2, -58.5, 846, -50.5];
export const cruzSurface = line => line(LANE, 5.6, 'sett');
export function planCruzSanPedro(W) {
  for (const k of Object.values(F)) {
    k.y = Math.min(W.ground(...k.e[0]), W.ground(...k.e[1])); k.top = k.eave - k.y; k.b = [];
    k.v = k.stone ? [[-2, k.stone, 'ashlar', lin('#8d7b66', .9)], [k.stone, k.top, 'plaster', k.c]] : [[-2, k.top, 'plaster', k.c]];
    k.h = k.h.map(h => h[4] === 'G' ? [h[0], h[1], h[2], h[3], 'R', h[5]] : h).filter(h => h[1] + h[3] < k.top - .15);
  }
  planFronts(W, F); planTerrace(W, T);
}
export function cruzSanPedro(B, K, W, c) {
  K.c = c; terrace(B, K, W, c, T);
  Object.entries(F).forEach(([n, { foot, up, rough, pipe, ...k }], i) => {
    const R = random(6130 + i), f = front(B, K, W, c, k, 6100 + i), L = f.length, box = (m, a, v0, b, v1, w, col, w0 = 0) => b > a && f.box(m, a, v0, w0, b, v1, w, col, '');
    for (const [u, w, v0, v1] of up || []) box('ashlar', Math.max(0, u * L - w / 2), v0 + .15, Math.min(L, u * L + w / 2), v1 - .02, .02, GRAN);
    // Painted base, interrupted at the doors
    if (foot) { const doors = k.h.filter(h => h[1] < .3).map(h => [h[0] * L - h[2] / 2 - .16, h[0] * L + h[2] / 2 + .16]).sort((a, b) => a[0] - b[0]); let a = 0; for (const [p, q] of [...doors, [L, L]]) { box('plaster', a, -2, p, foot[0], .014, lin(foot[1], .5)); a = q; } }
    if (pipe) { f.box('paint', pipe * L - .05, 0, .03, pipe * L + .05, k.top - .15, .13, n === 'plain' ? IRON : lin('#b9bcbd')); }
    // Number 8: the plaster stops short of the big stones round every opening, so that the granite shows in uneven outlines
    if (rough) for (const [u, v, w, h] of k.h) for (const s of [-1, 1]) for (let y = v - (v > .3 ? .25 : 0); y < v + h + .3;) { const d = .32 + R() * .3, r = .22 + R() * .33, a = u * L + s * w / 2, e = Math.min(v + h + .42, y + d); box('ashlar', Math.max(0, Math.min(a, a + s * r)), y, Math.min(L, Math.max(a, a + s * r)), e, .018, GRAN); y = e; }
    // Cable along the front under the upper windows
    let p = null; for (let u = 0; u <= L + .01; u += L / 8) { const a = [u, 2.95 + Math.sin(u * 1.3 + i) * .05, .06]; if (p) K.rod(f, p, a, .013, 'paint', 3, IRON); p = a; }
    const bars = (u, v, w, h, col, step) => { for (let q = -w / 2; q <= w / 2 + .01; q += step) box('paint', u * L + q - .011, v, u * L + q + .011, v + h, .05, lin(col, 0), .025); for (const y of [v + .06, v + h * .36, v + h * .68, v + h - .06]) box('paint', u * L - w / 2, y - .012, u * L + w / 2, y + .012, .055, lin(col, 0), .03); };
    if (n === 'number1') { bars(.51, .05, 1.35, 2.4, '#e6e5e0', .15); for (const [u, w] of [[.17, .95], [.51, 1.25]]) railing(f, u * L - w / 2, u * L + w / 2, 3.18, .01, .16, .95, IRON); }
    if (n === 'garage') bars(.5, 2, 2.4, .5, '#55504a', .12);
    if (n === 'number3') bars(.5, .1, 1.3, 2.2, '#3b3e40', .16);
    if (n === 'number5A') { // dark wooden shed at the left, grey-blue bands, and openings closed with concrete blocks
      const blue = lin('#8c95a5', .5), a = .1 * L; box('wood', 0, 2.6, a, 5, .03, lin('#4a3d33', .6)); box('rubble', 0, -2, a, 2.6, .03, lin('#6e675c', .8)); box('plaster', a, 2.72, L, 2.95, .03, blue); box('plaster', a, -2, L, .55, .016, blue); box('plaster', a, k.top - .5, L, k.top - .2, .03, blue); box('plaster', a, .5, a + .14, k.top - .2, .025, blue); box('plaster', L - .14, .5, L, k.top - .2, .025, blue);
      for (const [u, v, w, h, t] of k.h) { const x = u * L - w / 2, y = x + w; box('plaster', x - .15, v, x, v + h + .15, .03, blue); box('plaster', y, v, y + .13, v + h + .15, .03, blue); box('plaster', x, v + h, y, v + h + .15, .03, blue); if (v > .3) box('plaster', x - .15, v - .15, y + .13, v, .04, blue);
        if (t === 'O') { box('plaster', x, v, y, v + h, -.03, lin('#8f8c82', .6), -.1); for (let q = v, r = 0; q < v + h - .05; q += .2, r++) { box('plaster', x, q, y, q + .012, -.027, lin('#6f6c64'), -.03); for (let s = x + (r % 2 ? .2 : .4); s < y; s += .4) box('plaster', s, q, s + .012, Math.min(v + h, q + .2), -.027, lin('#6f6c64'), -.03); } }
        else for (let q = v + h - .06; q > v + h * .35; q -= .08) box('paint', x + .05, q - .073, y - .05, q, -.06, lin('#d2d2cb', .2), -.1); }
      box('metal', .87 * L, 2.5, .87 * L + .36, 2.85, .2, lin('#a8a592')); }
  });
}
